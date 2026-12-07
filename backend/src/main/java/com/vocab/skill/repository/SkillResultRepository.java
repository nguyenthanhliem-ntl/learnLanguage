package com.vocab.skill.repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.vocab.skill.dto.SkillResultSummary;

/** SKILL_RESULT rows (JDBC, like the statistics queries). Every query is filtered by USER_ID. */
@Repository
public class SkillResultRepository {

    /**
     * One line per exercise set: attempts, best score (highest CORRECT/TOTAL, the latest when tied) and the latest
     * score. {@code where} adds conditions after USER_ID / LANGUAGE_CODE.
     */
    private static final String SUMMARY = """
            SELECT R.SKILL, R.EXERCISE_KEY,
                   MAX(R.LEVEL_CODE) KEEP (DENSE_RANK LAST ORDER BY R.CREATED_AT, R.ID) AS LEVEL_CODE,
                   COUNT(*) AS ATTEMPTS,
                   MAX(R.CORRECT) KEEP (DENSE_RANK FIRST ORDER BY R.CORRECT / R.TOTAL DESC, R.CREATED_AT DESC, R.ID DESC) AS BEST_CORRECT,
                   MAX(R.TOTAL) KEEP (DENSE_RANK FIRST ORDER BY R.CORRECT / R.TOTAL DESC, R.CREATED_AT DESC, R.ID DESC) AS BEST_TOTAL,
                   MAX(R.CORRECT) KEEP (DENSE_RANK LAST ORDER BY R.CREATED_AT, R.ID) AS LAST_CORRECT,
                   MAX(R.TOTAL) KEEP (DENSE_RANK LAST ORDER BY R.CREATED_AT, R.ID) AS LAST_TOTAL,
                   MAX(R.CREATED_AT) AS LAST_AT
            FROM SKILL_RESULT R
            WHERE R.USER_ID = ? AND R.LANGUAGE_CODE = ?
            """;

    private final JdbcTemplate jdbc;

    public SkillResultRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void insert(Long userId, String lang, String skill, String level, String exercise, int correct, int total,
                       LocalDateTime createdAt) {
        jdbc.update("""
                INSERT INTO SKILL_RESULT (USER_ID, LANGUAGE_CODE, SKILL, LEVEL_CODE, EXERCISE_KEY, CORRECT, TOTAL, CREATED_AT)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, userId, lang, skill, level, exercise, correct, total, Timestamp.valueOf(createdAt));
    }

    /** Results of every exercise set of one skill. */
    public List<SkillResultSummary> summaries(Long userId, String lang, String skill) {
        return jdbc.query(SUMMARY + " AND R.SKILL = ? GROUP BY R.SKILL, R.EXERCISE_KEY ORDER BY R.EXERCISE_KEY",
                SkillResultRepository::toSummary, userId, lang, skill);
    }

    /** Results of one exercise set. */
    public Optional<SkillResultSummary> summary(Long userId, String lang, String skill, String exercise) {
        return jdbc.query(SUMMARY + " AND R.SKILL = ? AND R.EXERCISE_KEY = ? GROUP BY R.SKILL, R.EXERCISE_KEY",
                SkillResultRepository::toSummary, userId, lang, skill, exercise).stream().findFirst();
    }

    private static SkillResultSummary toSummary(ResultSet rs, int i) throws SQLException {
        return new SkillResultSummary(rs.getString("SKILL"), rs.getString("EXERCISE_KEY"), rs.getString("LEVEL_CODE"),
                rs.getLong("ATTEMPTS"), rs.getInt("BEST_CORRECT"), rs.getInt("BEST_TOTAL"),
                rs.getInt("LAST_CORRECT"), rs.getInt("LAST_TOTAL"), rs.getTimestamp("LAST_AT").toLocalDateTime());
    }
}
