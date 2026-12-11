package com.vocab.study.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vocab.common.ApiException;
import com.vocab.common.AppClock;
import com.vocab.library.Language;
import com.vocab.study.Grade;
import com.vocab.study.Sm2Calculator;
import com.vocab.study.dto.AnswerMode;
import com.vocab.study.dto.AnswerRequest;
import com.vocab.study.dto.AnswerResponse;
import com.vocab.study.dto.ReviewRoundResponse;
import com.vocab.study.entity.ProgressStatus;
import com.vocab.study.entity.StudyLog;
import com.vocab.study.entity.UserWordProgress;
import com.vocab.study.repository.StudyLogRepository;
import com.vocab.study.repository.UserWordProgressRepository;
import com.vocab.word.dto.WordResponse;
import com.vocab.word.dto.WordStatus;
import com.vocab.word.entity.Word;
import com.vocab.word.repository.WordRepository;

/**
 * SM-2 review (CLAUDE.md §5.4): due words first, then words with many mistakes / not reviewed for a long time.
 * Each round has about 20–30 words: up to 30 due words, topped up with not-yet-due words if fewer than 20.
 * Words learned today can be mixed in first ({@code fresh}) so they are practised again the same day.
 */
@Service
public class ReviewService {

    public static final int MIN_ROUND = 20;
    public static final int MAX_ROUND = 30;
    /** Upper bound of words on the "Learned today" page. */
    static final int MAX_TODAY = 200;

    /** Upper bound of words learned today mixed into one round. */
    public static final int MAX_FRESH = 15;
    /** Most ids accepted in {@code ids} / {@code exclude} (the client only sends the most recent ones). */
    public static final int MAX_ID_LIST = 200;

    private final UserWordProgressRepository progressRepository;
    private final WordRepository wordRepository;
    private final StudyLogRepository studyLogRepository;
    private final ReviewQuestionBuilder questionBuilder;
    private final Sm2Calculator sm2;
    private final AppClock clock;

    public ReviewService(UserWordProgressRepository progressRepository, WordRepository wordRepository,
                         StudyLogRepository studyLogRepository, ReviewQuestionBuilder questionBuilder,
                         Sm2Calculator sm2, AppClock clock) {
        this.progressRepository = progressRepository;
        this.wordRepository = wordRepository;
        this.studyLogRepository = studyLogRepository;
        this.questionBuilder = questionBuilder;
        this.sm2 = sm2;
        this.clock = clock;
    }

    /**
     * Builds one review round from every learned word of the language (self-added and from all levels / topics),
     * whatever level new words currently come from.
     *
     * @param language language of the round
     * @param ids     if given: review exactly these words (e.g. words just answered wrong); {@code exclude} is ignored
     * @param exclude words already reviewed in this session, not picked again
     * @param fresh   how many words learned today to mix in (they come back every round, {@code exclude} does not apply
     *                to them), so new words are practised again the same day instead of only tomorrow
     */
    @Transactional(readOnly = true)
    public ReviewRoundResponse getRound(Long userId, Language language, Collection<Long> ids, Collection<Long> exclude,
                                        Integer fresh) {
        // The lists travel in the URL and end up in an SQL "in (...)" (Oracle allows at most 1000 items)
        if ((ids != null && ids.size() > MAX_ID_LIST) || (exclude != null && exclude.size() > MAX_ID_LIST)) {
            throw ApiException.badRequest("TOO_MANY_IDS", "Danh sách từ gửi lên quá dài (tối đa " + MAX_ID_LIST + " từ)");
        }
        String lang = language.code();
        String level = null; // null = all levels (the repository queries can still narrow to one level)
        List<UserWordProgress> selected = (ids != null && !ids.isEmpty())
                ? progressRepository.findLearnedByWordIds(userId, clock.today(), ids).stream().limit(MAX_ROUND).toList()
                : selectWithFresh(userId, lang, level, exclude, fresh == null ? 0 : fresh);

        List<WordResponse> words = toWordResponses(userId, selected);
        return new ReviewRoundResponse(
                questionBuilder.build(words, ReviewQuestionBuilder.withoutSpellings(
                        wordRepository.findAllOptions(userId, lang),
                        wordRepository.findHiddenSpellings(userId, lang, clock.today())), language),
                progressRepository.countLearned(userId, lang, level));
    }

    /**
     * "Learned today" page: one question for every word first learned today (up to {@link #MAX_TODAY}), whatever its
     * schedule, including words marked "Already known". Answers on that page are not sent back: SM-2, logs and stats
     * stay untouched. A new day starts with an empty list. {@code learnedCount} = number of words learned today.
     */
    @Transactional(readOnly = true)
    public ReviewRoundResponse getToday(Long userId, Language language) {
        String lang = language.code();
        LocalDate today = clock.today();
        List<UserWordProgress> learned = progressRepository.findAllLearnedBetween(userId, lang, null,
                today.atStartOfDay(), today.plusDays(1).atStartOfDay(), PageRequest.of(0, MAX_TODAY));
        List<WordResponse> words = toWordResponses(userId, learned);
        return new ReviewRoundResponse(
                questionBuilder.build(words, wordRepository.findAllOptions(userId, lang), language), words.size());
    }

    /** Words learned today first (up to {@code fresh}), then the usual SM-2 selection for the rest of the round. */
    private List<UserWordProgress> selectWithFresh(Long userId, String lang, String level, Collection<Long> exclude,
                                                   int fresh) {
        int freshCount = Math.min(Math.max(fresh, 0), MAX_FRESH);
        List<UserWordProgress> result = new ArrayList<>();
        if (freshCount > 0) {
            LocalDate today = clock.today();
            result.addAll(progressRepository.findLearnedBetween(userId, lang, level, today, today.atStartOfDay(),
                    today.plusDays(1).atStartOfDay(), PageRequest.of(0, freshCount)));
        }
        Set<Long> skip = new HashSet<>(exclude == null ? List.of() : exclude);
        result.forEach(p -> skip.add(p.getWordId()));
        result.addAll(selectBySchedule(userId, lang, level, skip, MAX_ROUND - result.size(),
                Math.max(MIN_ROUND - result.size(), 0)));
        return result;
    }

    /** Up to {@code max} due words; topped up with not-yet-due words when there are fewer than {@code min}. */
    private List<UserWordProgress> selectBySchedule(Long userId, String lang, String level, Collection<Long> exclude,
                                                    int max, int min) {
        LocalDate today = clock.today();
        // "not in" with an empty list is invalid SQL: use an id that does not exist
        Collection<Long> safeExclude = (exclude == null || exclude.isEmpty()) ? List.of(-1L) : exclude;

        List<UserWordProgress> result = new ArrayList<>(
                progressRepository.findDue(userId, lang, level, today, safeExclude, PageRequest.of(0, max)));
        if (result.size() < min) {
            result.addAll(progressRepository.findNotDue(userId, lang, level, today, safeExclude,
                    PageRequest.of(0, min - result.size())));
        }
        return result;
    }

    private List<WordResponse> toWordResponses(Long userId, List<UserWordProgress> progresses) {
        if (progresses.isEmpty()) {
            return List.of();
        }
        Map<Long, ProgressStatus> statusByWord = new HashMap<>();
        Set<Long> wordIds = new LinkedHashSet<>();
        for (UserWordProgress p : progresses) {
            statusByWord.put(p.getWordId(), p.getStatus());
            wordIds.add(p.getWordId());
        }
        Map<Long, Word> wordsById = new HashMap<>();
        for (Word w : wordRepository.findByUserIdAndIdIn(userId, wordIds)) {
            wordsById.put(w.getId(), w);
        }
        return wordIds.stream()
                .filter(wordsById::containsKey)
                .map(id -> WordResponse.from(wordsById.get(id), statusByWord.get(id)))
                .toList();
    }

    /** Records an answer: updates SM-2, the correct/wrong counters and logs QUIZ / LISTEN. */
    @Transactional
    public AnswerResponse answer(Long userId, Long wordId, AnswerRequest request) {
        UserWordProgress progress = progressRepository.findByUserIdAndWordId(userId, wordId)
                .filter(p -> p.getStatus() != ProgressStatus.NEW)
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "NOT_LEARNED",
                        "Từ này chưa được học nên chưa thể ôn tập"));

        Grade grade = request.resolvedGrade();
        boolean correct = grade.correct();
        LocalDate today = clock.today();
        if (correct && !progress.isDue(today)) {
            // Early review answered correctly: keep the SM-2 schedule whatever the grade
            // (only due words get a longer interval)
            progress.recordEarlyCorrect(clock.now());
        } else {
            // Due (any grade), or wrong on an early review (word forgotten): update with SM-2
            progress.apply(sm2.next(progress.sm2State(), grade), correct, today, clock.now());
        }
        studyLogRepository.save(new StudyLog(userId, wordId, request.answer().activityType(), correct, grade,
                clock.now()));

        return new AnswerResponse(wordId, WordStatus.from(progress.getStatus()), progress.getIntervalDays(),
                progress.getNextReviewDate());
    }

    /**
     * "Already known": recorded as an EASY answer (SM-2 as usual), then the word is left out of review
     * for the rest of today. It comes back from tomorrow on, following its schedule.
     */
    @Transactional
    public AnswerResponse markKnown(Long userId, Long wordId, AnswerMode answer) {
        AnswerResponse response = answer(userId, wordId, new AnswerRequest(answer, Grade.EASY));
        progressRepository.findByUserIdAndWordId(userId, wordId).ifPresent(p -> p.hideOn(clock.today()));
        return response;
    }
}
