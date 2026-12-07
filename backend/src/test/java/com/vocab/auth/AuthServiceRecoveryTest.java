package com.vocab.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.LocalDateTime;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import com.vocab.auth.dto.AuthResponse;
import com.vocab.auth.dto.RegisterRequest;
import com.vocab.auth.dto.ResetPasswordRequest;
import com.vocab.auth.service.AuthService;
import com.vocab.auth.service.RecoveryCodes;
import com.vocab.common.ApiException;
import com.vocab.common.AppClock;
import com.vocab.config.JwtService;
import com.vocab.config.TokenVersionCache;
import com.vocab.user.entity.User;
import com.vocab.user.repository.UserRepository;

@ExtendWith(MockitoExtension.class)
class AuthServiceRecoveryTest {

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(4);

    @Mock
    private UserRepository users;
    @Mock
    private JwtService jwt;
    @Mock
    private AppClock clock;
    @Mock
    private TokenVersionCache tokenVersions;

    private AuthService service;

    @BeforeEach
    void setUp() {
        service = new AuthService(users, encoder, jwt, clock, tokenVersions);
        lenient().when(jwt.generate(any(), anyString(), anyInt())).thenReturn("token");
        lenient().when(clock.now()).thenReturn(LocalDateTime.of(2026, 12, 7, 9, 0));
    }

    private User userWithCode(String[] codeOut) {
        User user = new User("alice", encoder.encode("old-password"), 20, LocalDateTime.now());
        ReflectionTestUtils.setField(user, "id", 7L);
        codeOut[0] = RecoveryCodes.issue(encoder, user);
        when(users.findByUsername("alice")).thenReturn(Optional.of(user));
        return user;
    }

    @Test
    void registerReturnsTheRecoveryCodeOnce() {
        AuthResponse res = service.register(new RegisterRequest("Alice", "secret1"));
        assertThat(res.recoveryCode()).matches("[A-Z2-9]{4}(-[A-Z2-9]{4}){3}");
        assertThat(res.user().hasRecoveryCode()).isTrue();
    }

    @Test
    void resetChangesPasswordRevokesTokensAndReplacesTheCode() {
        String[] code = new String[1];
        User user = userWithCode(code);

        AuthResponse res = service.resetPassword(new ResetPasswordRequest(" ALICE ", code[0].toLowerCase(), "new-password"));

        assertThat(encoder.matches("new-password", user.getPasswordHash())).isTrue();
        assertThat(user.getTokenVersion()).isEqualTo(1);
        assertThat(res.recoveryCode()).isNotNull().isNotEqualTo(code[0]);
        assertThat(encoder.matches(RecoveryCodes.normalize(code[0]), user.getRecoveryCodeHash())).isFalse();
        verify(tokenVersions).evictAfterCommit(7L);
    }

    @Test
    void wrongCodeUnknownUserAndAccountWithoutCodeGiveTheSameError() {
        String[] code = new String[1];
        User user = userWithCode(code);
        String hashBefore = user.getPasswordHash();

        assertInvalid(new ResetPasswordRequest("alice", "AAAA-BBBB-CCCC-DDDD", "new-password"));
        assertInvalid(new ResetPasswordRequest("alice", "not a code", "new-password"));
        when(users.findByUsername("bob")).thenReturn(Optional.empty());
        assertInvalid(new ResetPasswordRequest("bob", code[0], "new-password"));

        User legacy = new User("carol", encoder.encode("pw"), 20, LocalDateTime.now());
        when(users.findByUsername("carol")).thenReturn(Optional.of(legacy));
        assertInvalid(new ResetPasswordRequest("carol", code[0], "new-password"));

        assertThat(user.getPasswordHash()).isEqualTo(hashBefore);
        verify(tokenVersions, never()).evictAfterCommit(anyLong());
    }

    private void assertInvalid(ResetPasswordRequest request) {
        assertThatThrownBy(() -> service.resetPassword(request))
                .isInstanceOf(ApiException.class)
                .extracting("code").isEqualTo("INVALID_RECOVERY");
    }
}
