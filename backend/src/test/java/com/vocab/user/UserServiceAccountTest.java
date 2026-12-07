package com.vocab.user;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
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

import com.vocab.auth.service.RecoveryCodes;
import com.vocab.common.ApiException;
import com.vocab.config.JwtService;
import com.vocab.config.TokenVersionCache;
import com.vocab.user.dto.DeleteAccountRequest;
import com.vocab.user.dto.PasswordConfirmRequest;
import com.vocab.user.dto.RecoveryCodeResponse;
import com.vocab.user.entity.User;
import com.vocab.user.repository.UserRepository;
import com.vocab.user.service.UserService;

@ExtendWith(MockitoExtension.class)
class UserServiceAccountTest {

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(4);

    @Mock
    private UserRepository users;
    @Mock
    private JwtService jwt;
    @Mock
    private TokenVersionCache tokenVersions;

    private UserService service;
    private User user;

    @BeforeEach
    void setUp() {
        service = new UserService(users, encoder, jwt, tokenVersions);
        user = new User("alice", encoder.encode("secret1"), 20, LocalDateTime.now());
        ReflectionTestUtils.setField(user, "id", 7L);
        when(users.findById(7L)).thenReturn(Optional.of(user));
    }

    @Test
    void deleteNeedsPasswordAndUsernameTypedAgain() {
        service.deleteAccount(7L, new DeleteAccountRequest("secret1", " Alice "));
        verify(users).delete(user);
        verify(tokenVersions).evictAfterCommit(7L);
    }

    @Test
    void deleteWithWrongPasswordOrUsernameKeepsTheAccount() {
        assertCode(() -> service.deleteAccount(7L, new DeleteAccountRequest("wrong", "alice")), "WRONG_PASSWORD");
        assertCode(() -> service.deleteAccount(7L, new DeleteAccountRequest("secret1", "alic")), "USERNAME_MISMATCH");
        verify(users, never()).delete(any());
        verify(tokenVersions, never()).evictAfterCommit(anyLong());
    }

    @Test
    void regenerateRecoveryCodeNeedsThePasswordAndReplacesTheOldCode() {
        String old = RecoveryCodes.issue(encoder, user);
        assertCode(() -> service.regenerateRecoveryCode(7L, new PasswordConfirmRequest("wrong")), "WRONG_PASSWORD");
        assertThat(encoder.matches(RecoveryCodes.normalize(old), user.getRecoveryCodeHash())).isTrue();

        RecoveryCodeResponse res = service.regenerateRecoveryCode(7L, new PasswordConfirmRequest("secret1"));
        assertThat(encoder.matches(RecoveryCodes.normalize(res.recoveryCode()), user.getRecoveryCodeHash())).isTrue();
        assertThat(encoder.matches(RecoveryCodes.normalize(old), user.getRecoveryCodeHash())).isFalse();
    }

    private static void assertCode(org.assertj.core.api.ThrowableAssert.ThrowingCallable call, String code) {
        assertThatThrownBy(call).isInstanceOf(ApiException.class).extracting("code").isEqualTo(code);
    }
}
