-- V15: certificate practice tests (TOEIC score bands, TOPIK levels) are saved in SKILL_RESULT with SKILL = 'CERT'.
-- LEVEL_CODE = the band / level (T0, T300 ... T850 for TOEIC; TOPIK1..TOPIK6), EXERCISE_KEY = the test (toeic-t600-1).
-- A test is passed when CORRECT / TOTAL >= 80% (computed, not stored).
ALTER TABLE SKILL_RESULT DROP CONSTRAINT CK_SKILL_RESULT_SKILL;
ALTER TABLE SKILL_RESULT ADD CONSTRAINT CK_SKILL_RESULT_SKILL
    CHECK (SKILL IN ('LISTENING', 'SPEAKING', 'READING', 'WRITING', 'CERT'));
