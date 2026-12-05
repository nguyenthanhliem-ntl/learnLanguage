-- V9: "Already known" in review hides a word for the rest of the day (HIDDEN_ON = that day).
-- The word comes back from the next day on, following its SM-2 schedule.

ALTER TABLE USER_WORD_PROGRESS ADD (HIDDEN_ON DATE);
