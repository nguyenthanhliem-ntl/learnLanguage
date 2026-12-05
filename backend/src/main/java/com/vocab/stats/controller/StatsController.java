package com.vocab.stats.controller;

import java.time.YearMonth;
import java.util.List;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vocab.config.AuthUser;
import com.vocab.library.Language;
import com.vocab.stats.dto.ActivityDay;
import com.vocab.stats.dto.DashboardResponse;
import com.vocab.stats.service.StatsService;

@RestController
@RequestMapping("/api/stats")
public class StatsController {

    private final StatsService statsService;

    public StatsController(StatsService statsService) {
        this.statsService = statsService;
    }

    /** Figures of one language ({@code lang}, default English): the daily goal is counted per language. */
    @GetMapping("/dashboard")
    public DashboardResponse dashboard(@AuthenticationPrincipal AuthUser user,
                                       @RequestParam(required = false) String lang) {
        return statsService.dashboard(user.id(), Language.parse(lang));
    }

    /** {@code days}: 7 or 30. {@code lang}: one language, empty = all languages. */
    @GetMapping("/activity")
    public List<ActivityDay> activity(@AuthenticationPrincipal AuthUser user,
                                      @RequestParam(required = false) String lang,
                                      @RequestParam(defaultValue = "7") int days) {
        return statsService.activity(user.id(), optionalLang(lang), days);
    }

    /** {@code month}: yyyy-MM within the last 12 months, empty = current month. {@code lang}: empty = all languages. */
    @GetMapping("/monthly")
    public List<ActivityDay> monthly(@AuthenticationPrincipal AuthUser user,
                                     @RequestParam(required = false) String lang,
                                     @RequestParam(required = false) YearMonth month) {
        return statsService.monthly(user.id(), optionalLang(lang), month);
    }

    /** Empty = all languages; otherwise a known language code (unknown = 400). */
    private static String optionalLang(String lang) {
        return lang == null || lang.isBlank() ? null : Language.parse(lang).code();
    }
}
