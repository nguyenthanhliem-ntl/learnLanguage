package com.vocab.study;

/**
 * How well the user remembered a word (self-rated after a correct answer; a wrong answer is always AGAIN).
 * {@link #quality()} is the SM-2 quality q (0..5) used in the ease-factor formula.
 */
public enum Grade {
    /** Quên: forgotten / answered wrong. */
    AGAIN(1),
    /** Khó: remembered with difficulty. */
    HARD(3),
    /** Được: remembered (default when the user does not choose). */
    GOOD(4),
    /** Dễ: remembered easily ("Already known" too). */
    EASY(5);

    private final int quality;

    Grade(int quality) {
        this.quality = quality;
    }

    public int quality() {
        return quality;
    }

    public boolean correct() {
        return this != AGAIN;
    }
}
