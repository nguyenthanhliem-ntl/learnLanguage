package com.vocab.skill.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.vocab.config.AuthUser;
import com.vocab.skill.dto.SkillResultRequest;
import com.vocab.skill.dto.SkillResultSummary;
import com.vocab.skill.service.SkillResultService;

@RestController
@RequestMapping("/api/skills/results")
public class SkillResultController {

    private final SkillResultService service;

    public SkillResultController(SkillResultService service) {
        this.service = service;
    }

    /** Results of every exercise set of one skill ({@code skill}: LISTENING | SPEAKING | READING | WRITING). */
    @GetMapping
    public List<SkillResultSummary> results(@AuthenticationPrincipal AuthUser user,
                                            @RequestParam String skill,
                                            @RequestParam(required = false) String lang) {
        return service.results(user.id(), lang, skill);
    }

    /** Saves a finished attempt of an exercise set; returns the updated results of that set. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SkillResultSummary save(@AuthenticationPrincipal AuthUser user,
                                   @Valid @RequestBody SkillResultRequest request) {
        return service.save(user.id(), request);
    }
}
