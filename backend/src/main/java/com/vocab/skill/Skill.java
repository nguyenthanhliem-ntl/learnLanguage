package com.vocab.skill;

import java.util.Locale;

import com.vocab.common.ApiException;

/** The four skills whose exercise results are saved (SKILL_RESULT.SKILL). */
public enum Skill {
    LISTENING, SPEAKING, READING, WRITING;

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
