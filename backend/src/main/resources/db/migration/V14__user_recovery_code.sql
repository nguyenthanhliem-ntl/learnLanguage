-- V14: password recovery without e-mail. Each account gets a random recovery code, shown to the user once;
-- only its BCrypt hash is stored. NULL = no code yet (accounts created before V14 until they generate one).
ALTER TABLE USERS ADD (RECOVERY_CODE_HASH VARCHAR2(100 CHAR));
