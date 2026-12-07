package com.vocab.stats.repository;

import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

/**
 * Statistics queries grouped by day (TRUNC on Oracle), written with JDBC for brevity.
 * Every query is filtered by USER_ID; {@code lang} ("en", "ko"...) narrows it to one language, null = all languages.
 */
@Repository
public class StatsRepository {

    /** Activity count per day and type. */
    public record DailyCount(LocalDate date, String activityType, long count) {
    }

    /** Skill exercises in one day: questions answered and exercise sets finished. */
    public record DailySkill(LocalDate date, long questions, long exercises) {
    }

    /** Word count per progress status. */
    public record StatusCount(String status, long count) {
    }

    private final JdbcTemplate jdbc;

    public StatsRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** SQL condition on a row with a WORD_ID column ({@code alias}.WORD_ID) limiting it to one language, or nothing. */
    private static String langFilter(String alias, String lang) {
        return lang == null ? "" : " AND EXISTS (SELECT 1 FROM WORDS W WHERE W.ID = " + alias + ".WORD_ID AND W.LANGUAGE_CODE = ?)";
    }

    private static Object[] params(String lang, Object... base) {
        if (lang == null) {
            return base;
        }
        Object[] all = Arrays.copyOf(base, base.length + 1);
        all[base.length] = lang;
        return all;
    }

    public List<DailyCount> countByDay(Long userId, String lang, LocalDateTime from) {
        return jdbc.query("""
                SELECT TRUNC(L.CREATED_AT) AS DAY, L.ACTIVITY_TYPE, COUNT(*) AS CNT
                FROM STUDY_LOG L
                WHERE L.USER_ID = ? AND L.CREATED_AT >= ?""" + langFilter("L", lang) + """

                GROUP BY TRUNC(L.CREATED_AT), L.ACTIVITY_TYPE
                """,
                (rs, i) -> new DailyCount(rs.getTimestamp("DAY").toLocalDateTime().toLocalDate(),
                        rs.getString("ACTIVITY_TYPE"), rs.getLong("CNT")),
                params(lang, userId, Timestamp.valueOf(from)));
    }

    /** Skill exercises per day (SKILL_RESULT): questions answered and exercise sets finished. */
    public List<DailySkill> skillByDay(Long userId, String lang, LocalDateTime from) {
        return jdbc.query("""
                SELECT TRUNC(R.CREATED_AT) AS DAY, SUM(R.TOTAL) AS QUESTIONS, COUNT(*) AS EXERCISES
                FROM SKILL_RESULT R
                WHERE R.USER_ID = ? AND R.CREATED_AT >= ?""" + skillLangFilter(lang) + """

                GROUP BY TRUNC(R.CREATED_AT)
                """,
                (rs, i) -> new DailySkill(rs.getTimestamp("DAY").toLocalDateTime().toLocalDate(),
                        rs.getLong("QUESTIONS"), rs.getLong("EXERCISES")),
                params(lang, userId, Timestamp.valueOf(from)));
    }

    /** Days with activity (words or skill exercises), used to compute the streak. */
    public Set<LocalDate> studyDays(Long userId, String lang, LocalDateTime from) {
        Set<LocalDate> days = new HashSet<>(jdbc.query("""
                SELECT DISTINCT TRUNC(L.CREATED_AT) AS DAY
                FROM STUDY_LOG L
                WHERE L.USER_ID = ? AND L.CREATED_AT >= ?""" + langFilter("L", lang),
                (rs, i) -> rs.getTimestamp("DAY").toLocalDateTime().toLocalDate(),
                params(lang, userId, Timestamp.valueOf(from))));
        skillByDay(userId, lang, from).forEach(d -> days.add(d.date()));
        return days;
    }

    /** SKILL_RESULT has its own LANGUAGE_CODE column. */
    private static String skillLangFilter(String lang) {
        return lang == null ? "" : " AND R.LANGUAGE_CODE = ?";
    }

    public List<StatusCount> countByStatus(Long userId, String lang) {
        return jdbc.query("""
                SELECT P.STATUS, COUNT(*) AS CNT
                FROM USER_WORD_PROGRESS P
                WHERE P.USER_ID = ?""" + langFilter("P", lang) + """

                GROUP BY P.STATUS
                """,
                (rs, i) -> new StatusCount(rs.getString("STATUS"), rs.getLong("CNT")),
                params(lang, userId));
    }

    public long countDue(Long userId, String lang, LocalDate today) {
        Long n = jdbc.queryForObject("""
                SELECT COUNT(*) FROM USER_WORD_PROGRESS P
                WHERE P.USER_ID = ? AND P.STATUS <> 'NEW' AND P.NEXT_REVIEW_DATE <= ?""" + langFilter("P", lang),
                Long.class, params(lang, userId, java.sql.Date.valueOf(today)));
        return n == null ? 0 : n;
    }

    public long countWords(Long userId, String lang) {
        Long n = lang == null
                ? jdbc.queryForObject("SELECT COUNT(*) FROM WORDS WHERE USER_ID = ?", Long.class, userId)
                : jdbc.queryForObject("SELECT COUNT(*) FROM WORDS WHERE USER_ID = ? AND LANGUAGE_CODE = ?", Long.class,
                        userId, lang);
        return n == null ? 0 : n;
    }
}
