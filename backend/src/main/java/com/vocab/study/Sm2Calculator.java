package com.vocab.study;

import java.math.BigDecimal;
import java.math.RoundingMode;

import org.springframework.stereotype.Component;

import com.vocab.study.entity.ProgressStatus;

/**
 * SM-2 spaced repetition with four self-rated grades (see CLAUDE.md §5.4).
 * <ul>
 *   <li>AGAIN (forgotten / wrong): repetitions = 0, interval = 1, easeFactor = max(1.3, easeFactor - 0.2).</li>
 *   <li>HARD / GOOD / EASY: repetitions + 1. Base interval: 1st time 1 day, 2nd time 3 days, then
 *       HARD = max(interval + 1, round(interval * 1.2)), GOOD = round(interval * easeFactor),
 *       EASY = round(interval * easeFactor * 1.3); EASY also gets the 1.3 bonus on the first two intervals.</li>
 *   <li>Then the ease factor follows the original SM-2 formula with q = 3 / 4 / 5:
 *       easeFactor += 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02), i.e. HARD -0.14, GOOD +0, EASY +0.1,
 *       kept within [1.3, 3.0]. The interval uses the ease before this answer.</li>
 *   <li>Ease factor starts at 2.5. interval &gt;= 21 moves the word to MASTERED.</li>
 *   <li>interval is capped at {@link #MAX_INTERVAL} days (column INTERVAL_DAYS is NUMBER(5)).</li>
 * </ul>
 */
@Component
public class Sm2Calculator {

    public static final double INITIAL_EASE_FACTOR = 2.5;
    public static final double MIN_EASE_FACTOR = 1.3;
    public static final double MAX_EASE_FACTOR = 3.0;
    public static final double WRONG_PENALTY = 0.2;
    /** Interval multiplier for HARD (instead of the ease factor). */
    public static final double HARD_MULTIPLIER = 1.2;
    /** Extra interval multiplier for EASY. */
    public static final double EASY_BONUS = 1.3;
    public static final int MASTERED_INTERVAL = 21;
    /** Maximum review interval: 10 years. */
    public static final int MAX_INTERVAL = 3650;

    /** SM-2 state of one word. */
    public record State(double easeFactor, int intervalDays, int repetitions) {

        /** A word that has never been reviewed. */
        public static State initial() {
            return new State(INITIAL_EASE_FACTOR, 0, 0);
        }
    }

    /** Result after one answer. */
    public record Result(State state, ProgressStatus status) {

        public BigDecimal easeFactorDecimal() {
            return BigDecimal.valueOf(state.easeFactor()).setScale(2, RoundingMode.HALF_UP);
        }
    }

    public Result next(State current, Grade grade) {
        if (grade == Grade.AGAIN) {
            double ease = Math.max(MIN_EASE_FACTOR, round2(current.easeFactor() - WRONG_PENALTY));
            return new Result(new State(ease, 1, 0), ProgressStatus.LEARNING);
        }

        int repetitions = current.repetitions() + 1;
        double ef = current.easeFactor();
        long interval = switch (repetitions) {
            case 1 -> grade == Grade.EASY ? Math.round(1 * EASY_BONUS) : 1;
            case 2 -> grade == Grade.EASY ? Math.round(3 * EASY_BONUS) : 3;
            default -> {
                int prev = Math.max(current.intervalDays(), 1);
                yield switch (grade) {
                    case HARD -> Math.max(prev + 1L, Math.round(prev * HARD_MULTIPLIER));
                    case EASY -> Math.round(prev * ef * EASY_BONUS);
                    default -> Math.round(prev * ef);
                };
            }
        };
        int capped = (int) Math.min(Math.max(interval, 1), MAX_INTERVAL);

        int fromPerfect = 5 - grade.quality();
        double ease = round2(ef + 0.1 - fromPerfect * (0.08 + fromPerfect * 0.02));
        ease = Math.min(MAX_EASE_FACTOR, Math.max(MIN_EASE_FACTOR, ease));
        return new Result(new State(ease, capped, repetitions), statusFor(capped, repetitions));
    }

    private static ProgressStatus statusFor(int interval, int repetitions) {
        if (interval >= MASTERED_INTERVAL) {
            return ProgressStatus.MASTERED;
        }
        // Just memorised for the first time: learning; answered correctly 2+ times: in the review cycle
        return repetitions >= 2 ? ProgressStatus.REVIEW : ProgressStatus.LEARNING;
    }

    /** Rounds to 2 decimals to avoid floating-point drift (2.5 - 0.2 - 0.2 ...). */
    private static double round2(double value) {
        return BigDecimal.valueOf(value).setScale(2, RoundingMode.HALF_UP).doubleValue();
    }
}
