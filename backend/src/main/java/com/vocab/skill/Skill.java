package com.vocab.skill;

import java.util.Locale;

import com.vocab.common.ApiException;

/** Kinds of saved exercise results (SKILL_RESULT.SKILL): the four skills and certificate practice tests (CERT, V15). */
public enum Skill {
    LISTENING, SPEAKING, READING, WRITING, CERT;

    /** Parses a request value (case-insensitive); unknown or empty = 400. */
    public static Skill parse(String value) {
        if (value != null) {
            try {
                return valueOf(value.trim().toUpperCase(Locale.ROOT));
            } catch (IllegalArgumentException ignored) {
                // fall through to the error below
            }
        }
        throw ApiException.badRequest("INVALID_SKILL", "Kỹ năng không hợp lệ");
    }
}
