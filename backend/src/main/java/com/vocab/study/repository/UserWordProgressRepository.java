package com.vocab.study.repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.vocab.study.entity.UserWordProgress;

public interface UserWordProgressRepository extends JpaRepository<UserWordProgress, Long> {

    String LEARNED = "p.userId = :userId and p.status <> com.vocab.study.entity.ProgressStatus.NEW";

    /**
     * Learned words of one language, limited to one level / topic bank when {@code :level} is given
     * (null = every learned word of the language: self-added + all levels).
     */
    String LEARNED_IN = LEARNED
            + " and p.wordId in (select w.id from Word w where w.userId = :userId and w.languageCode = :lang"
            + " and (:level is null or w.libraryId in"
            + " (select v.id from LibraryWord v where v.languageCode = :lang and v.levelCode = :level)))";

    /** Not marked "Already known" today. */
    String NOT_HIDDEN = " and (p.hiddenOn is null or p.hiddenOn <> :today)";

    Optional<UserWordProgress> findByUserIdAndWordId(Long userId, Long wordId);

    @Query("select count(p) from UserWordProgress p where " + LEARNED_IN)
    long countLearned(@Param("userId") Long userId, @Param("lang") String lang, @Param("level") String level);

    /** Words due for review (next_review_date <= today), earliest due first. {@code exclude} must not be empty. */
    @Query("select p from UserWordProgress p where " + LEARNED_IN + NOT_HIDDEN
            + " and p.nextReviewDate <= :today and p.wordId not in :exclude"
            + " order by p.nextReviewDate, p.id")
    List<UserWordProgress> findDue(@Param("userId") Long userId, @Param("lang") String lang,
                                   @Param("level") String level, @Param("today") LocalDate today,
                                   @Param("exclude") Collection<Long> exclude, Pageable pageable);

    /** Words not due yet: most mistakes first, then least recently reviewed. {@code exclude} must not be empty. */
    @Query("select p from UserWordProgress p where " + LEARNED_IN + NOT_HIDDEN
            + " and (p.nextReviewDate is null or p.nextReviewDate > :today) and p.wordId not in :exclude"
            + " order by p.wrongCount desc, p.lastReviewedAt asc nulls first, p.id")
    List<UserWordProgress> findNotDue(@Param("userId") Long userId, @Param("lang") String lang,
                                      @Param("level") String level, @Param("today") LocalDate today,
                                      @Param("exclude") Collection<Long> exclude, Pageable pageable);

    /**
     * Every word of one language first learned (LEARN log) in [from, to), in learning order, including the ones marked
     * "Already known": used by the "Learned today" page, which changes nothing.
     */
    @Query("select p from UserWordProgress p where " + LEARNED_IN
            + " and p.wordId in (select l.wordId from StudyLog l where l.userId = :userId"
            + " and l.activityType = com.vocab.study.entity.ActivityType.LEARN"
            + " and l.createdAt >= :from and l.createdAt < :to)"
            + " order by p.id")
    List<UserWordProgress> findAllLearnedBetween(@Param("userId") Long userId, @Param("lang") String lang,
                                                 @Param("level") String level,
                                                 @Param("from") LocalDateTime from, @Param("to") LocalDateTime to,
                                                 Pageable pageable);

    /**
     * Words of the current level learned (LEARN log) in [from, to), e.g. today: words not reviewed even once since
     * they were learned first (learning counts as one correct answer, so their only answer is that one), then words
     * answered wrong since (repetitions back to 0), then the least recently seen. Learning sets lastReviewedAt, so
     * without the first key the words just learned would come last and could miss the round right after learning.
     */
    @Query("select p from UserWordProgress p where " + LEARNED_IN + NOT_HIDDEN
            + " and p.wordId in (select l.wordId from StudyLog l where l.userId = :userId"
            + " and l.activityType = com.vocab.study.entity.ActivityType.LEARN"
            + " and l.createdAt >= :from and l.createdAt < :to)"
            + " order by case when p.correctCount + p.wrongCount <= 1 then 0 else 1 end,"
            + " p.repetitions asc, p.lastReviewedAt asc nulls first, p.id")
    List<UserWordProgress> findLearnedBetween(@Param("userId") Long userId, @Param("lang") String lang,
                                              @Param("level") String level, @Param("today") LocalDate today,
                                              @Param("from") LocalDateTime from, @Param("to") LocalDateTime to,
                                              Pageable pageable);

    @Query("select p from UserWordProgress p where " + LEARNED + NOT_HIDDEN + " and p.wordId in :wordIds")
    List<UserWordProgress> findLearnedByWordIds(@Param("userId") Long userId, @Param("today") LocalDate today,
                                                @Param("wordIds") Collection<Long> wordIds);
}
