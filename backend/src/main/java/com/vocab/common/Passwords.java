package com.vocab.common;

import java.nio.charset.StandardCharsets;

import org.springframework.security.crypto.password.PasswordEncoder;

/** Password helpers around BCrypt's 72-byte limit. */
public final class Passwords {

    /** BCrypt only uses the first 72 bytes and newer Spring Security versions reject longer input. */
    public static final int MAX_BYTES = 72;

    private Passwords() {
    }

    /** Like {@link PasswordEncoder#matches}, but a password BCrypt cannot take is simply wrong (no exception, no 500). */
    public static boolean matches(PasswordEncoder encoder, String raw, String hash) {
        if (raw == null || raw.getBytes(StandardCharsets.UTF_8).length > MAX_BYTES) {
            return false;
        }
        return encoder.matches(raw, hash);
    }
}
