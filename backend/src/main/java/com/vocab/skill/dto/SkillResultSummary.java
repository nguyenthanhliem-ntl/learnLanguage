package com.vocab.skill.dto;

import java.time.LocalDateTime;

/**
 * Results of one exercise set: done when {@code attempts > 0}.
 *
 * @param bestCorrect / bestTotal best score (highest ratio, the latest one when tied)
 * @param lastCorrect / lastTotal score of the latest attempt
 */
public record SkillResultSummary(
        String skill,
        String exercise,
        String level,
        long attempts,
        int bestCorrect,
        int bestTotal,
        int lastCorrect,
        int lastTotal,
        LocalDateTime lastAt) {
}
