package com.vocab.study;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;

import com.vocab.study.Sm2Calculator.Result;
import com.vocab.study.Sm2Calculator.State;
import com.vocab.study.dto.AnswerMode;
import com.vocab.study.dto.AnswerRequest;
import com.vocab.study.entity.ProgressStatus;

class Sm2CalculatorTest {

    private final Sm2Calculator sm2 = new Sm2Calculator();

    @Test
    void initialState_hasEaseFactor25() {
        assertThat(State.initial()).isEqualTo(new State(2.5, 0, 0));
    }

    // ---- GOOD: the classic SM-2 path, ease unchanged (q = 4)

    @Test
    void firstGood_interval1_learning() {
        Result r = sm2.next(State.initial(), Grade.GOOD);

        assertThat(r.state()).isEqualTo(new State(2.5, 1, 1));
        assertThat(r.status()).isEqualTo(ProgressStatus.LEARNING);
    }

    @Test
    void secondGood_interval3_review() {
        Result r = sm2.next(new State(2.5, 1, 1), Grade.GOOD);

        assertThat(r.state()).isEqualTo(new State(2.5, 3, 2));
        assertThat(r.status()).isEqualTo(ProgressStatus.REVIEW);
    }

    @Test
    void thirdGood_intervalTimesEaseFactor_rounded() {
        // 3 * 2.5 = 7.5 -> 8
        assertThat(sm2.next(new State(2.5, 3, 2), Grade.GOOD).state()).isEqualTo(new State(2.5, 8, 3));
    }

    @Test
    void goodStreak_reachesMasteredAtInterval21() {
        State s = State.initial();
        int[] expectedIntervals = {1, 3, 8, 20, 50};
        ProgressStatus[] expectedStatus = {
            ProgressStatus.LEARNING, ProgressStatus.REVIEW, ProgressStatus.REVIEW,
            ProgressStatus.REVIEW, ProgressStatus.MASTERED};

        for (int i = 0; i < expectedIntervals.length; i++) {
            Result r = sm2.next(s, Grade.GOOD);
            assertThat(r.state().intervalDays()).as("lần đúng thứ %d", i + 1).isEqualTo(expectedIntervals[i]);
            assertThat(r.status()).as("lần đúng thứ %d", i + 1).isEqualTo(expectedStatus[i]);
            s = r.state();
        }
    }

    @Test
    void masteredBoundary_interval21IsMastered() {
        // 10 * 2.1 = 21
        Result r = sm2.next(new State(2.1, 10, 4), Grade.GOOD);

        assertThat(r.state().intervalDays()).isEqualTo(21);
        assertThat(r.status()).isEqualTo(ProgressStatus.MASTERED);
    }

    // ---- HARD (q = 3): ease -0.14, interval x1.2 (at least +1 day)

    @Test
    void hard_lowersEaseAndGrowsIntervalSlowly() {
        Result r = sm2.next(new State(2.5, 10, 4), Grade.HARD);

        assertThat(r.state()).isEqualTo(new State(2.36, 12, 5));
    }

    @Test
    void hard_alwaysAddsAtLeastOneDay() {
        // 3 * 1.2 = 3.6 -> 4; 1 * 1.2 = 1.2 -> 1 but at least 2
        assertThat(sm2.next(new State(2.5, 3, 2), Grade.HARD).state().intervalDays()).isEqualTo(4);
        assertThat(sm2.next(new State(2.5, 1, 2), Grade.HARD).state().intervalDays()).isEqualTo(2);
    }

    @Test
    void hard_firstTwoRepetitionsKeepBaseIntervals() {
        assertThat(sm2.next(State.initial(), Grade.HARD).state()).isEqualTo(new State(2.36, 1, 1));
        assertThat(sm2.next(new State(2.36, 1, 1), Grade.HARD).state()).isEqualTo(new State(2.22, 3, 2));
    }

    // ---- EASY (q = 5): ease +0.1 (max 3.0), interval x ease x 1.3

    @Test
    void easy_raisesEaseAndAddsBonus() {
        // 10 * 2.5 * 1.3 = 32.5 -> 33
        Result r = sm2.next(new State(2.5, 10, 4), Grade.EASY);

        assertThat(r.state()).isEqualTo(new State(2.6, 33, 5));
        assertThat(r.status()).isEqualTo(ProgressStatus.MASTERED);
    }

    @Test
    void easy_bonusOnFirstIntervals() {
        assertThat(sm2.next(State.initial(), Grade.EASY).state().intervalDays()).isEqualTo(1); // 1.3 -> 1
        assertThat(sm2.next(new State(2.6, 1, 1), Grade.EASY).state().intervalDays()).isEqualTo(4); // 3.9 -> 4
    }

    @Test
    void easy_easeFactorCappedAt30() {
        State s = new State(2.5, 1, 1);
        for (int i = 0; i < 10; i++) {
            s = sm2.next(s, Grade.EASY).state();
        }
        assertThat(s.easeFactor()).isEqualTo(Sm2Calculator.MAX_EASE_FACTOR);
    }

    @Test
    void easeRecoversAfterMistakes_onlyWithEasy() {
        State s = new State(1.3, 1, 0); // after several mistakes
        for (int i = 0; i < 3; i++) {
            s = sm2.next(s, Grade.GOOD).state();
        }
        assertThat(s.easeFactor()).isEqualTo(1.3); // original SM-2: GOOD keeps the ease
        for (int i = 0; i < 3; i++) {
            s = sm2.next(s, Grade.EASY).state();
        }
        assertThat(s.easeFactor()).isEqualTo(1.6); // 1.3 + 3 x 0.1, no floating-point drift
    }

    @Test
    void gradesOrderIntervals() {
        State s = new State(2.5, 10, 4);
        int hard = sm2.next(s, Grade.HARD).state().intervalDays();
        int good = sm2.next(s, Grade.GOOD).state().intervalDays();
        int easy = sm2.next(s, Grade.EASY).state().intervalDays();
        assertThat(hard).isLessThan(good);
        assertThat(good).isLessThan(easy);
    }

    // ---- AGAIN: reset

    @Test
    void again_resetsRepetitionsAndInterval_lowersEaseFactor() {
        Result r = sm2.next(new State(2.5, 20, 4), Grade.AGAIN);

        assertThat(r.state()).isEqualTo(new State(2.3, 1, 0));
        assertThat(r.status()).isEqualTo(ProgressStatus.LEARNING);
    }

    @Test
    void easeFactorNeverBelow13() {
        State s = new State(1.4, 3, 2);
        s = sm2.next(s, Grade.AGAIN).state();
        assertThat(s.easeFactor()).isEqualTo(1.3);
        s = sm2.next(s, Grade.AGAIN).state();
        assertThat(s.easeFactor()).isEqualTo(1.3);
        assertThat(sm2.next(new State(1.35, 10, 4), Grade.HARD).state().easeFactor()).isEqualTo(1.3);
    }

    @Test
    void repeatedAgain_hasNoFloatingPointDrift() {
        State s = State.initial();
        for (int i = 0; i < 3; i++) {
            s = sm2.next(s, Grade.AGAIN).state();
        }
        // 2.5 - 0.2 * 3 = 1.9 (not 1.9000000000000001)
        assertThat(s.easeFactor()).isEqualTo(1.9);
    }

    @Test
    void againThenGood_restartsFromInterval1() {
        State afterWrong = sm2.next(new State(2.5, 8, 3), Grade.AGAIN).state();

        assertThat(sm2.next(afterWrong, Grade.GOOD).state()).isEqualTo(new State(2.3, 1, 1));
    }

    // ---- Limits

    @Test
    void easeFactorDecimal_hasScale2() {
        assertThat(sm2.next(State.initial(), Grade.GOOD).easeFactorDecimal()).isEqualTo(new BigDecimal("2.50"));
    }

    @Test
    void interval_isCappedAtMaxInterval() {
        // 76488 * 2.5 = 191220 exceeds INTERVAL_DAYS NUMBER(5): must stop at MAX_INTERVAL
        Result r = sm2.next(new State(2.5, 76488, 13), Grade.EASY);

        assertThat(r.state().intervalDays()).isEqualTo(Sm2Calculator.MAX_INTERVAL);
        assertThat(r.status()).isEqualTo(ProgressStatus.MASTERED);
    }

    @Test
    void manyEasyInARow_neverExceedsMaxInterval() {
        State s = State.initial();
        for (int i = 0; i < 50; i++) {
            s = sm2.next(s, Grade.EASY).state();
            assertThat(s.intervalDays()).isBetween(1, Sm2Calculator.MAX_INTERVAL);
        }
    }

    // ---- Request: grade or the old "correct" flag

    @Test
    void answerRequest_resolvesGrade() {
        assertThat(new AnswerRequest(AnswerMode.CHOICE, true, null).resolvedGrade()).isEqualTo(Grade.GOOD);
        assertThat(new AnswerRequest(AnswerMode.CHOICE, false, null).resolvedGrade()).isEqualTo(Grade.AGAIN);
        assertThat(new AnswerRequest(AnswerMode.TYPE, null, Grade.HARD).resolvedGrade()).isEqualTo(Grade.HARD);
    }

    @Test
    void answerRequest_validation() {
        assertThat(new AnswerRequest(AnswerMode.CHOICE, null, null).isResultValid()).isFalse();
        assertThat(new AnswerRequest(AnswerMode.CHOICE, false, Grade.EASY).isResultValid()).isFalse();
        assertThat(new AnswerRequest(AnswerMode.CHOICE, true, Grade.AGAIN).isResultValid()).isFalse();
        assertThat(new AnswerRequest(AnswerMode.CHOICE, true, Grade.EASY).isResultValid()).isTrue();
        assertThatThrownBy(() -> Grade.valueOf("PERFECT")).isInstanceOf(IllegalArgumentException.class);
    }
}
