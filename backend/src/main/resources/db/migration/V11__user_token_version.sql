-- V11: revoke JWTs. Every token carries the user's TOKEN_VERSION ("ver" claim); changing the password increments it,
-- so tokens issued before stop working (401) even though they have not expired.
ALTER TABLE USERS ADD (TOKEN_VERSION NUMBER(10) DEFAULT 0 NOT NULL);
