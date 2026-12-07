package com.vocab.stats.service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vocab.common.ApiException;
import com.vocab.common.AppClock;
import com.vocab.library.Language;
import com.vocab.stats.dto.ActivityDay;
import com.vocab.stats.dto.DashboardResponse;
import com.vocab.stats.repository.StatsRepository;
import com.vocab.stats.repository.StatsRepository.DailyCount;
import com.vocab.stats.repository.StatsRepository.DailySkill;
import com.vocab.stats.repository.StatsRepository.StatusCount;
import com.vocab.study.entity.ActivityType;
import com.vocab.user.service.UserService;

/** Dashboard statistics (CLAUDE.md §5.5). */
@Service
public class StatsService {

    public static final List<Integer> ALLOWED_DAYS = List.of(7, 30);
    /** Number of months the monthly chart can show (including the current month). */
    public static final int MONTHS_BACK = 12;
    /** Maximum streak computed; long enough for normal learners without scanning the whole history. */
    private static final int STREAK_LOOKBACK_DAYS = 400;

    private final StatsRepository statsRepository;
    private final UserService userService;
    private final AppClock clock;

    public StatsService(StatsRepository statsRepository, UserService userService, AppClock clock) {
        this.statsRepository = statsRepository;
        this.userService = userService;
        this.clock = clock;
    }

    @Transactional(readOnly = true)
    public DashboardResponse dashboard(Long userId, Language language) {
        // Per language: the daily goal is counted per language, so summing languages would show e.g. 40/20
        String lang = language.code();
        LocalDate today = clock.today();

        long learnedToday = 0;
        long reviewedToday = 0;
        for (DailyCount c : statsRepository.countByDay(userId, lang, today.atStartOfDay())) {
            if (ActivityType.LEARN.name().equals(c.activityType())) {
                learnedToday += c.count();
            } else {
                reviewedToday += c.count();
            }
        }

        long mastered = 0;
        long learning = 0;
        for (StatusCount s : statsRepository.countByStatus(userId, lang)) {
            switch (s.status()) {
                case "MASTERED" -> mastered += s.count();
                case "LEARNING", "REVIEW" -> learning += s.count();
                default -> { } // NEW: counted as Not started
            }
        }
        long totalWords = statsRepository.countWords(userId, lang);

        int streak = StreakCalculator.streak(
                statsRepository.studyDays(userId, lang, today.minusDays(STREAK_LOOKBACK_DAYS).atStartOfDay()), today);

        return new DashboardResponse(learnedToday, userService.getMe(userId).dailyGoal(), reviewedToday,
                statsRepository.countDue(userId, lang, today), streak, totalWords, mastered, learning,
                Math.max(totalWords - mastered - learning, 0));
    }

    /**
     * Activity for the last {@code days} days (including today), every day included even without study.
     * {@code lang}: one language, null = all languages (as on the overview page).
     */
    @Transactional(readOnly = true)
    public List<ActivityDay> activity(Long userId, String lang, int days) {
        int safeDays = ALLOWED_DAYS.contains(days) ? days : 7;
        LocalDate today = clock.today();
        LocalDate from = today.minusDays(safeDays - 1L);

        return daysBetween(userId, lang, from, today);
    }

    /**
     * Daily activity for one month within the last 12 months (the current month only up to today).
     * {@code month} null = current month. {@code lang}: one language, null = all languages.
     */
    @Transactional(readOnly = true)
    public List<ActivityDay> monthly(Long userId, String lang, YearMonth month) {
        LocalDate today = clock.today();
        YearMonth current = YearMonth.from(today);
        YearMonth target = month == null ? current : month;
        if (target.isAfter(current) || target.isBefore(current.minusMonths(MONTHS_BACK - 1L))) {
            throw ApiException.badRequest("INVALID_MONTH", "Chỉ xem được 12 tháng gần nhất");
        }
        LocalDate end = target.equals(current) ? today : target.atEndOfMonth();
        return daysBetween(userId, lang, target.atDay(1), end);
    }

    /** Every day in [from, to], including days without study. */
    private List<ActivityDay> daysBetween(Long userId, String lang, LocalDate from, LocalDate to) {
        // [learned, reviewed, skill questions, skill exercises]
        Map<LocalDate, long[]> byDay = new HashMap<>();
        for (DailyCount c : statsRepository.countByDay(userId, lang, from.atStartOfDay())) {
            long[] counts = byDay.computeIfAbsent(c.date(), d -> new long[4]);
            counts[ActivityType.LEARN.name().equals(c.activityType()) ? 0 : 1] += c.count();
        }
        for (DailySkill s : statsRepository.skillByDay(userId, lang, from.atStartOfDay())) {
            long[] counts = byDay.computeIfAbsent(s.date(), d -> new long[4]);
            counts[2] += s.questions();
            counts[3] += s.exercises();
        }

        List<ActivityDay> result = new ArrayList<>();
        for (LocalDate d = from; !d.isAfter(to); d = d.plusDays(1)) {
            long[] counts = byDay.getOrDefault(d, new long[4]);
            result.add(new ActivityDay(d, counts[0], counts[1], counts[2], counts[3]));
        }
        return result;
    }
}
