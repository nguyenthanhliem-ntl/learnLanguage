package com.vocab.study.controller;

import java.util.List;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vocab.config.AuthUser;
import com.vocab.library.Language;
import com.vocab.study.dto.AnswerRequest;
import com.vocab.study.dto.AnswerResponse;
import com.vocab.study.dto.NewWordsResponse;
import com.vocab.study.dto.RememberResponse;
import com.vocab.study.dto.ReviewRoundResponse;
import com.vocab.study.service.LearnService;
import com.vocab.study.service.ReviewService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/study")
public class StudyController {

    private final LearnService learnService;
    private final ReviewService reviewService;

    public StudyController(LearnService learnService, ReviewService reviewService) {
        this.learnService = learnService;
        this.reviewService = reviewService;
    }

    /** POST: may copy words of the selected level into the user's bank (not a safe, repeatable GET). */
    @PostMapping("/new")
    public NewWordsResponse newWords(@AuthenticationPrincipal AuthUser user,
                                     @RequestParam(required = false) String lang,
                                     @RequestParam(required = false) Integer limit) {
        return learnService.getNewWords(user.id(), Language.parse(lang), limit);
    }

    @PostMapping("/new/{wordId}/remember")
    public RememberResponse remember(@AuthenticationPrincipal AuthUser user, @PathVariable Long wordId) {
        return learnService.remember(user.id(), wordId);
    }

    /**
     * One review round of 20–30 words of one language ({@code lang}, default English) based on SM-2.
     * {@code exclude}: words already reviewed in this session. {@code ids}: review exactly these words (e.g. words just answered wrong).
     * {@code fresh}: number of words learned today to mix into the round.
     */
    @GetMapping("/review")
    public ReviewRoundResponse review(@AuthenticationPrincipal AuthUser user,
                                      @RequestParam(required = false) String lang,
                                      @RequestParam(required = false) List<Long> ids,
                                      @RequestParam(required = false) List<Long> exclude,
                                      @RequestParam(required = false) Integer fresh) {
        return reviewService.getRound(user.id(), Language.parse(lang), ids, exclude, fresh);
    }

    /** "Learned today" page: one question for every word first learned today; answers there are not saved. */
    @GetMapping("/today")
    public ReviewRoundResponse today(@AuthenticationPrincipal AuthUser user,
                                     @RequestParam(required = false) String lang) {
        return reviewService.getToday(user.id(), Language.parse(lang));
    }

    /** "Already known": counted as a correct answer and hidden from review for the rest of today. */
    @PostMapping("/review/{wordId}/known")
    public AnswerResponse known(@AuthenticationPrincipal AuthUser user, @PathVariable Long wordId,
                                @Valid @RequestBody AnswerRequest request) {
        return reviewService.markKnown(user.id(), wordId, request.answer());
    }

    @PostMapping("/review/{wordId}/answer")
    public AnswerResponse answer(@AuthenticationPrincipal AuthUser user, @PathVariable Long wordId,
                                 @Valid @RequestBody AnswerRequest request) {
        return reviewService.answer(user.id(), wordId, request);
    }
}
