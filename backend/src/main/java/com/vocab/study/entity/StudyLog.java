package com.vocab.study.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import com.vocab.study.Grade;

/** Learn / review history, used for statistics and streaks. */
@Entity
@Table(name = "STUDY_LOG")
public class StudyLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID")
    private Long id;

    @Column(name = "USER_ID", nullable = false)
    private Long userId;

    @Column(name = "WORD_ID", nullable = false)
    private Long wordId;

    @Enumerated(EnumType.STRING)
    @Column(name = "ACTIVITY_TYPE", nullable = false, length = 10)
    private ActivityType activityType;

    /** null for LEARN, true/false for QUIZ and LISTEN. */
    @Column(name = "IS_CORRECT")
    private Boolean correct;

    /** Self-rated grade of a review answer (V13); null for LEARN. */
    @Enumerated(EnumType.STRING)
    @Column(name = "GRADE", length = 10)
    private Grade grade;

    @Column(name = "CREATED_AT", nullable = false)
    private LocalDateTime createdAt;

    protected StudyLog() {
    }

    /** Learning a new word (no grade). */
    public StudyLog(Long userId, Long wordId, ActivityType activityType, Boolean correct, LocalDateTime createdAt) {
        this(userId, wordId, activityType, correct, null, createdAt);
    }

    public StudyLog(Long userId, Long wordId, ActivityType activityType, Boolean correct, Grade grade,
                    LocalDateTime createdAt) {
        this.userId = userId;
        this.wordId = wordId;
        this.activityType = activityType;
        this.correct = correct;
        this.grade = grade;
        this.createdAt = createdAt;
    }

    public Grade getGrade() {
        return grade;
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public Long getWordId() {
        return wordId;
    }

    public ActivityType getActivityType() {
        return activityType;
    }

    public Boolean getCorrect() {
        return correct;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
