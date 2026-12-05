package com.vocab.config;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;

/** A token is accepted only with the user's current TOKEN_VERSION; the version is cached for a short time. */
class TokenVersionCacheTest {

    private final JdbcTemplate jdbc = mock(JdbcTemplate.class);
    private final Clock clock = Clock.fixed(Instant.parse("2026-12-05T00:00:00Z"), ZoneOffset.UTC);
    private final TokenVersionCache cache = new TokenVersionCache(jdbc, clock);

    private void dbVersion(Long userId, Integer... versions) {
        var stub = when(jdbc.queryForList(anyString(), eq(Integer.class), eq(userId)));
        for (Integer v : versions) {
            stub = stub.thenReturn(v == null ? List.of() : List.of(v));
        }
    }

    @Test
    void currentVersionIsAccepted_olderIsRejected() {
        dbVersion(1L, 2);
        assertThat(cache.isCurrent(1L, 2)).isTrue();
        assertThat(cache.isCurrent(1L, 1)).isFalse();
    }

    @Test
    void deletedUserIsRejected() {
        dbVersion(7L, (Integer) null);
        assertThat(cache.isCurrent(7L, 0)).isFalse();
    }

    @Test
    void versionIsCached_untilEvicted() {
        dbVersion(1L, 0, 1);
        assertThat(cache.isCurrent(1L, 0)).isTrue();
        assertThat(cache.isCurrent(1L, 0)).isTrue(); // cached, no second query
        verify(jdbc, times(1)).queryForList(anyString(), eq(Integer.class), eq(1L));

        cache.evict(1L); // password changed
        assertThat(cache.isCurrent(1L, 0)).isFalse();
        assertThat(cache.isCurrent(1L, 1)).isTrue();
    }
}
