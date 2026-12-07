package com.vocab.study.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotNull;

import com.vocab.study.Grade;

/**
 * A review answer. {@code grade}: AGAIN (wrong) | HARD | GOOD | EASY, self-rated after a correct answer.
 * {@code correct} is still accepted alone (true = GOOD, false = AGAIN); when both are sent they must agree.
 */
public record AnswerRequest(
        @NotNull(message = "Thiếu cách trả lời")
        AnswerMode answer,

        Boolean correct,

        Grade grade) {

    public AnswerRequest(AnswerMode answer, Grade grade) {
        this(answer, null, grade);
    }

    @AssertTrue(message = "Thiếu hoặc sai kết quả trả lời")
    public boolean isResultValid() {
        if (grade == null) {
            return correct != null;
        }
        return correct == null || correct == grade.correct();
    }

    /** Grade to apply (call after validation). */
    public Grade resolvedGrade() {
        if (grade != null) {
            return grade;
        }
        return Boolean.TRUE.equals(correct) ? Grade.GOOD : Grade.AGAIN;
    }
}
