package com.vocab.stats.dto;

import java.time.LocalDate;

/**
 * Activity in one day.
 *
 * @param learned        new words learned
 * @param reviewed       review questions answered
 * @param skillQuestions questions answered in skill exercises (Listening, Speaking, Reading, Writing)
 * @param skillExercises skill exercise sets finished
 */
public record ActivityDay(LocalDate date, long learned, long reviewed, long skillQuestions, long skillExercises) {
}
