package com.vocab.auth;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.HashSet;
import java.util.Set;

import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.vocab.auth.service.RecoveryCodes;
import com.vocab.user.entity.User;

class RecoveryCodesTest {

    @Test
    void generatesFourGroupsWithoutLookAlikeCharacters() {
        for (int i = 0; i < 200; i++) {
            String code = RecoveryCodes.generate();
            assertThat(code).matches("[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}");
            assertThat(code).doesNotContain("I", "O", "0", "1");
        }
    }

    @Test
    void codesAreRandom() {
        Set<String> seen = new HashSet<>();
        for (int i = 0; i < 1000; i++) {
            seen.add(RecoveryCodes.generate());
        }
        assertThat(seen).hasSize(1000);
    }

    @Test
    void normalizeIgnoresCaseDashesAndSpaces() {
        assertThat(RecoveryCodes.normalize("k7qm-3wzd-px9h-tb2n")).isEqualTo("K7QM3WZDPX9HTB2N");
        assertThat(RecoveryCodes.normalize("  K7QM 3WZD\tPX9H-TB2N ")).isEqualTo("K7QM3WZDPX9HTB2N");
    }

    @Test
    void normalizeRejectsWrongLengthOrCharacters() {
        assertThat(RecoveryCodes.normalize(null)).isNull();
        assertThat(RecoveryCodes.normalize("")).isNull();
        assertThat(RecoveryCodes.normalize("K7QM-3WZD-PX9H")).isNull();
        assertThat(RecoveryCodes.normalize("K7QM-3WZD-PX9H-TB2NA")).isNull();
        assertThat(RecoveryCodes.normalize("K7QM-3WZD-PX9H-TB2O")).isNull();
        assertThat(RecoveryCodes.normalize("K7QM-3WZD-PX9H-TB2!")).isNull();
    }

    @Test
    void issueStoresOnlyTheHashOfTheNormalizedCode() {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(4);
        User user = new User("alice", "x", 20, null);
        String code = RecoveryCodes.issue(encoder, user);
        assertThat(user.getRecoveryCodeHash()).isNotNull().doesNotContain(code);
        assertThat(encoder.matches(RecoveryCodes.normalize(code.toLowerCase()), user.getRecoveryCodeHash())).isTrue();

        String old = user.getRecoveryCodeHash();
        RecoveryCodes.issue(encoder, user);
        assertThat(encoder.matches(RecoveryCodes.normalize(code), user.getRecoveryCodeHash())).isFalse();
        assertThat(user.getRecoveryCodeHash()).isNotEqualTo(old);
    }
}
