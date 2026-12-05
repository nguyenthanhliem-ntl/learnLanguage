package com.vocab.config;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.Optional;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

/**
 * Creates and verifies JWTs (HS256). The subject is the userId, plus a username claim and the user's token version
 * ("ver"): {@link JwtAuthFilter} rejects tokens whose version is older than USERS.TOKEN_VERSION (password changed).
 */
@Component
public class JwtService {

    private static final int MIN_SECRET_BYTES = 32;
    private static final String CLAIM_USERNAME = "username";
    private static final String CLAIM_VERSION = "ver";

    /** A valid token: the user and the token version it was issued with (0 for tokens issued before V11). */
    public record TokenClaims(AuthUser user, int version) {
    }

    private final SecretKey key;
    private final Duration ttl;

    public JwtService(AppProperties props) {
        String secret = props.jwt().secret();
        if (secret == null || secret.getBytes(StandardCharsets.UTF_8).length < MIN_SECRET_BYTES) {
            throw new IllegalStateException("JWT_SECRET phải dài ít nhất " + MIN_SECRET_BYTES + " ký tự");
        }
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.ttl = Duration.ofMinutes(props.jwt().expirationMinutes());
    }

    public String generate(Long userId, String username, int tokenVersion) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim(CLAIM_USERNAME, username)
                .claim(CLAIM_VERSION, tokenVersion)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(ttl)))
                .signWith(key)
                .compact();
    }

    /** Returns the user and token version if the token is signed by us and not expired, otherwise empty. */
    public Optional<TokenClaims> parse(String token) {
        try {
            Claims claims = Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
            Integer version = claims.get(CLAIM_VERSION, Integer.class);
            AuthUser user = new AuthUser(Long.valueOf(claims.getSubject()), claims.get(CLAIM_USERNAME, String.class));
            return Optional.of(new TokenClaims(user, version == null ? 0 : version));
        } catch (JwtException | IllegalArgumentException e) {
            return Optional.empty();
        }
    }
}
