-- V13: self-rated grade of a review answer (Quên / Khó / Được / Dễ), used by SM-2 (CLAUDE.md §5.4).
-- IS_CORRECT stays (AGAIN = wrong), so statistics, streak and the 70% gate do not change.
-- NULL for LEARN rows and for answers saved before V13.

ALTER TABLE STUDY_LOG ADD (GRADE VARCHAR2(10 CHAR));
ALTER TABLE STUDY_LOG ADD CONSTRAINT CK_LOG_GRADE CHECK (GRADE IN ('AGAIN', 'HARD', 'GOOD', 'EASY'));
