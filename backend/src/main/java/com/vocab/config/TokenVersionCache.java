package com.vocab.config;

import java.time.Clock;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

/**
 * USERS.TOKEN_VERSION per user, cached for a short time so the JWT filter does not query the database on every request.
 * The user whose password just changed is evicted at once ({@link #evict}); other instances notice within {@link #TTL_MILLIS}.
 */
@Component
public class TokenVersionCache {

    static final long TTL_MILLIS = 30_000;

    private record Entry(Integer version, long loadedAt) {
    }

    private final JdbcTemplate jdbc;
    private final Clock clock;
    private final Map<Long, Entry> cache = new ConcurrentHashMap<>();

    @Autowired
    public TokenVersionCache(JdbcTemplate jdbc) {
        this(jdbc, Clock.systemUTC());
    }

    TokenVersionCache(JdbcTemplate jdbc, Clock clock) {
        this.jdbc = jdbc;
        this.clock = clock;
    }

    /** True when the token's version is the user's current one; false for revoked tokens and deleted users. */
    public boolean isCurrent(Long userId, int tokenVersion) {
        long now = clock.millis();
        Entry entry = cache.get(userId);
        if (entry == null || now - entry.loadedAt() > TTL_MILLIS) {
            entry = new Entry(load(userId), now);
            cache.put(userId, entry);
        }
        return entry.version() != null && entry.version() == tokenVersion;
    }

    public void evict(Long userId) {
        cache.remove(userId);
    }

    private Integer load(Long userId) {
        List<Integer> rows = jdbc.queryForList("SELECT TOKEN_VERSION FROM USERS WHERE ID = ?", Integer.class, userId);
        return rows.isEmpty() ? null : rows.get(0);
    }
}
