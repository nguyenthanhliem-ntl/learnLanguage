package com.vocab.common;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.nio.charset.StandardCharsets;
import java.util.Set;

import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.vocab.auth.dto.RegisterRequest;
import com.vocab.user.dto.ChangePasswordRequest;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;

/** BCrypt only takes 72 bytes: long Vietnamese passwords must give 400 / a failed login, never a 500. */
class PasswordsTest {

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(4);
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    // 30 characters, 90 bytes in UTF-8: passes @Size(max = 72) but not BCrypt
    private static final String LONG_VIETNAMESE = "ệ".repeat(30);

    @Test
    void longVietnameseIsOver72Bytes() {
        assertThat(LONG_VIETNAMESE).hasSize(30);
        assertThat(LONG_VIETNAMESE.getBytes(StandardCharsets.UTF_8)).hasSize(90);
    }

    @Test
    void bcryptRejectsMoreThan72Bytes() {
        // This is what used to end in a 500
        assertThatThrownBy(() -> encoder.encode(LONG_VIETNAMESE)).isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    void registerRejectsLongVietnamesePassword() {
        Set<ConstraintViolation<RegisterRequest>> violations =
                validator.validate(new RegisterRequest("minh", LONG_VIETNAMESE));
        assertThat(violations).extracting(v -> v.getPropertyPath().toString()).containsExactly("password");
    }

    @Test
    void registerAcceptsShortVietnamesePassword() {
        assertThat(validator.validate(new RegisterRequest("minh", "mậtkhẩucủatôi"))).isEmpty();
    }

    @Test
    void changePasswordRejectsLongNewPassword() {
        assertThat(validator.validate(new ChangePasswordRequest("old-pass", LONG_VIETNAMESE)))
                .extracting(v -> v.getPropertyPath().toString()).containsExactly("newPassword");
    }

    @Test
    void matchesIsFalseInsteadOfThrowingForLongPasswords() {
        String hash = encoder.encode("secret1");
        assertThat(Passwords.matches(encoder, LONG_VIETNAMESE, hash)).isFalse();
        assertThat(Passwords.matches(encoder, "secret1", hash)).isTrue();
        assertThat(Passwords.matches(encoder, "wrong", hash)).isFalse();
    }
}
