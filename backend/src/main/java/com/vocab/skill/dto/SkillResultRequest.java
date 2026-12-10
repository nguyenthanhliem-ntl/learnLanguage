package com.vocab.skill.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * A finished attempt of a skill exercise set.
 *
 * @param language language code, empty = English
 * @param skill    LISTENING | SPEAKING | READING | WRITING | CERT (certificate practice test)
 * @param level    level of the set (A1..C2), may be empty for sets without a level; for CERT the band / level
 *                 (T0..T850 for TOEIC, TOPIK1..TOPIK6)
 * @param exercise key of the set: a reading passage slug, "dictation-A1", "dialogue-A1-2"...
 * @param correct  questions answered correctly in this attempt
 * @param total    questions in the set
 */
public record SkillResultRequest(
        String language,
        @NotBlank String skill,
        @Size(max = 10) String level,
        @NotBlank @Pattern(regexp = "[a-z0-9][a-z0-9-]{0,99}", message = "Mã bài không hợp lệ") String exercise,
        @NotNull @Min(0) @Max(200) Integer correct,
        @NotNull @Min(1) @Max(200) Integer total) {
}
