package com.vocab.skill.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

import com.vocab.common.ApiException;
import com.vocab.library.Language;
import com.vocab.skill.Skill;
import com.vocab.skill.dto.SkillResultRequest;

class SkillResultServiceTest {

    private static SkillResultRequest req(String lang, String skill, String level, int correct, int total) {
        return new SkillResultRequest(lang, skill, level, "dictation-a1", correct, total);
    }

    @Test
    void parsesLanguageSkillAndLevel() {
        SkillResultService.Valid v = SkillResultService.validate(req(null, "reading", "b1", 3, 4));
        assertThat(v.language()).isEqualTo(Language.EN);
        assertThat(v.skill()).isEqualTo(Skill.READING);
        assertThat(v.level()).isEqualTo("B1");
    }

    @Test
    void levelIsOptional() {
        assertThat(SkillResultService.validate(req("en", "SPEAKING", " ", 10, 24)).level()).isNull();
    }

    @Test
    void rejectsUnknownSkillOrLevel() {
        assertThatThrownBy(() -> SkillResultService.validate(req("en", "cooking", "A1", 1, 2)))
                .isInstanceOf(ApiException.class);
        assertThatThrownBy(() -> SkillResultService.validate(req("en", "WRITING", "TOPIK1", 1, 2)))
                .isInstanceOf(ApiException.class);
    }

    @Test
    void rejectsMoreCorrectThanTotal() {
        assertThatThrownBy(() -> SkillResultService.validate(req("en", "LISTENING", "A1", 9, 8)))
                .isInstanceOf(ApiException.class);
    }
}
