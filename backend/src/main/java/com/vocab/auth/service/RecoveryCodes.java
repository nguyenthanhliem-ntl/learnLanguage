package com.vocab.auth.service;

import java.security.SecureRandom;
import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;

import com.vocab.user.entity.User;

/**
 * Account recovery codes: 16 random characters (80 bits) from an alphabet without look-alike characters
 * (no I, O, 0, 1), shown as XXXX-XXXX-XXXX-XXXX. Only a BCrypt hash of the normalized code is stored.
 */
public final class RecoveryCodes {

    static final String ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    public static final int LENGTH = 16;
    private static final int GROUP = 4;
    private static final SecureRandom RANDOM = new SecureRandom();

    private RecoveryCodes() {
    }

    /** A new code formatted in groups of 4, e.g. "K7QM-3WZD-PX9H-TB2N". */
    public static String generate() {
        StringBuilder sb = new StringBuilder(LENGTH + LENGTH / GROUP);
        for (int i = 0; i < LENGTH; i++) {
            if (i > 0 && i % GROUP == 0) {
                sb.append('-');
            }
            sb.append(ALPHABET.charAt(RANDOM.nextInt(ALPHABET.length())));
        }
        return sb.toString();
    }

    /** Gives the user a new code (only its hash is kept, the old code stops working); returns the code to show once. */
    public static String issue(PasswordEncoder encoder, User user) {
        String code = generate();
        user.setRecoveryCodeHash(encoder.encode(normalize(code)));
        return code;
    }

    /**
     * The form that is hashed and compared: upper case, without dashes and whitespace (so case and separators
     * do not matter when typing). Returns null when the input cannot be a code (wrong length or characters).
     */
    public static String normalize(String input) {
        if (input == null) {
            return null;
        }
        String s = input.replaceAll("[\\s-]", "").toUpperCase(Locale.ROOT);
        if (s.length() != LENGTH) {
            return null;
        }
        for (int i = 0; i < s.length(); i++) {
            if (ALPHABET.indexOf(s.charAt(i)) < 0) {
                return null;
            }
        }
        return s;
    }
}
