package com.vocab.library;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

import com.vocab.library.service.WordForms;

class WordFormsTest {

    @Test
    void exactWordComesFirst() {
        assertThat(WordForms.candidates("  Books ")).first().isEqualTo("books");
    }

    @Test
    void regularEndingsAreRemoved() {
        assertThat(WordForms.candidates("books")).contains("book");
        assertThat(WordForms.candidates("boxes")).contains("box");
        assertThat(WordForms.candidates("cities")).contains("city");
        assertThat(WordForms.candidates("studied")).contains("study");
        assertThat(WordForms.candidates("walked")).contains("walk");
        assertThat(WordForms.candidates("liked")).contains("like");
        assertThat(WordForms.candidates("stopped")).contains("stop");
        assertThat(WordForms.candidates("going")).contains("go");
        assertThat(WordForms.candidates("making")).contains("make");
        assertThat(WordForms.candidates("running")).contains("run");
        assertThat(WordForms.candidates("lying")).contains("lie");
        assertThat(WordForms.candidates("happier")).contains("happy");
        assertThat(WordForms.candidates("bigger")).contains("big");
        assertThat(WordForms.candidates("tallest")).contains("tall");
        assertThat(WordForms.candidates("easily")).contains("easy");
        assertThat(WordForms.candidates("quickly")).contains("quick");
    }

    @Test
    void possessiveAndCurlyApostrophe() {
        assertThat(WordForms.candidates("Tom’s")).contains("tom");
        assertThat(WordForms.candidates("don't")).containsExactly("don't");
    }

    @Test
    void notASingleWordGivesNothing() {
        assertThat(WordForms.candidates(null)).isEmpty();
        assertThat(WordForms.candidates("  ")).isEmpty();
        assertThat(WordForms.candidates("two words")).isEmpty();
        assertThat(WordForms.candidates("abc1")).isEmpty();
        assertThat(WordForms.candidates("a".repeat(41))).isEmpty();
    }

    @Test
    void doubleSIsNotAPlural() {
        assertThat(WordForms.candidates("class")).doesNotContain("clas");
    }
}
