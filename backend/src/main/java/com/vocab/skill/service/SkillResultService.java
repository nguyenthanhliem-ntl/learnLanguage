package com.vocab.skill.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vocab.common.ApiException;
import com.vocab.common.AppClock;
import com.vocab.library.Language;
import com.vocab.skill.Skill;
import com.vocab.skill.dto.SkillResultRequest;
import com.vocab.skill.dto.SkillResultSummary;
import com.vocab.skill.repository.SkillResultRepository;

/**
 * Results of the skill exercises (CLAUDE.md §5.9). The content is static on the client, so the score is sent by
 * the client like the review answers (CLAUDE.md §9: grading on the client is accepted for a personal app).
 */
@Service
public class SkillResultService {

    private final SkillResultRepository repository;
    private final AppClock clock;

    public SkillResultService(SkillResultRepository repository, AppClock clock) {
        this.repository = repository;
        this.clock = clock;
    }

    /** Saves a finished attempt and returns the updated results of that exercise set. */
    @Transactional
    public SkillResultSummary save(Long userId, SkillResultRequest request) {
        Valid v = validate(request);
        repository.insert(userId, v.language().code(), v.skill().name(), v.level(), request.exercise(),
                request.correct(), request.total(), clock.now());
        return repository.summary(userId, v.language().code(), v.skill().name(), request.exercise()).orElseThrow();
    }

    @Transactional(readOnly = true)
    public List<SkillResultSummary> results(Long userId, String lang, String skill) {
        return repository.summaries(userId, Language.parse(lang).code(), Skill.parse(skill).name());
    }

    /** Parsed request values. */
    record Valid(Language language, Skill skill, String level) {
    }

    /** Checks what Bean Validation cannot: known language, skill and level, and correct <= total. */
    static Valid validate(SkillResultRequest request) {
        Language language = Language.parse(request.language());
        Skill skill = Skill.parse(request.skill());
        boolean noLevel = request.level() == null || request.level().isBlank();
        String level;
        if (skill == Skill.CERT) {
            // Every certificate test belongs to a band / level
            level = language.parseCertLevel(noLevel ? null : request.level());
        } else {
            level = noLevel ? null : language.parseLevel(request.level());
        }
        if (request.correct() > request.total()) {
            throw ApiException.badRequest("INVALID_SCORE", "Số câu đúng không được lớn hơn tổng số câu");
        }
        return new Valid(language, skill, level);
    }
}
