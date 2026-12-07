package com.vocab.auth.service;

import java.util.Locale;
import java.util.Optional;
import java.util.UUID;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vocab.auth.dto.AuthResponse;
import com.vocab.auth.dto.LoginRequest;
import com.vocab.auth.dto.RegisterRequest;
import com.vocab.auth.dto.ResetPasswordRequest;
import com.vocab.common.ApiException;
import com.vocab.common.AppClock;
import com.vocab.common.Passwords;
import com.vocab.config.JwtService;
import com.vocab.config.TokenVersionCache;
import com.vocab.user.dto.UserResponse;
import com.vocab.user.entity.User;
import com.vocab.user.repository.UserRepository;
import com.vocab.user.service.UserService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AppClock clock;
    private final TokenVersionCache tokenVersions;
    /** Hash of a random password, checked when the username does not exist (same cost as a real check). */
    private final String dummyHash;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       JwtService jwtService, AppClock clock, TokenVersionCache tokenVersions) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.clock = clock;
        this.tokenVersions = tokenVersions;
        this.dummyHash = passwordEncoder.encode(UUID.randomUUID().toString());
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String username = normalizeUsername(request.username());
        if (userRepository.existsByUsername(username)) {
            throw usernameTaken();
        }
        User user = new User(username, passwordEncoder.encode(request.password()),
                UserService.DEFAULT_DAILY_GOAL, clock.now());
        String recoveryCode = RecoveryCodes.issue(passwordEncoder, user);
        try {
            userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException e) {
            // Two concurrent sign-ups with the same name: the unique constraint stops the second one
            throw usernameTaken();
        }
        return toResponse(user, recoveryCode);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        Optional<User> found = userRepository.findByUsername(normalizeUsername(request.username()));
        // Unknown username: still run BCrypt against a dummy hash, so the response time does not reveal
        // whether the account exists
        String hash = found.map(User::getPasswordHash).orElse(dummyHash);
        boolean ok = Passwords.matches(passwordEncoder, request.password(), hash);
        if (found.isEmpty() || !ok) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "Tên đăng nhập hoặc mật khẩu không đúng");
        }
        return toResponse(found.get(), null);
    }

    /**
     * Forgot password: username + recovery code → new password. Revokes every token issued so far and replaces the
     * recovery code (the one just used stops working); returns a token for this session and the new code.
     * Unknown username, account without a code and wrong code give the same error after the same BCrypt work,
     * so the answer does not reveal which accounts exist.
     */
    @Transactional
    public AuthResponse resetPassword(ResetPasswordRequest request) {
        Optional<User> found = userRepository.findByUsername(normalizeUsername(request.username()));
        String hash = found.map(User::getRecoveryCodeHash).orElse(null);
        String code = RecoveryCodes.normalize(request.recoveryCode());
        boolean ok = passwordEncoder.matches(code == null ? "" : code, hash == null ? dummyHash : hash);
        if (hash == null || code == null || !ok) {
            throw ApiException.badRequest("INVALID_RECOVERY", "Tên đăng nhập hoặc mã khôi phục không đúng");
        }
        User user = found.get();
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        user.revokeTokens();
        String newCode = RecoveryCodes.issue(passwordEncoder, user);
        tokenVersions.evictAfterCommit(user.getId());
        return toResponse(user, newCode);
    }

    private AuthResponse toResponse(User user, String recoveryCode) {
        String token = jwtService.generate(user.getId(), user.getUsername(), user.getTokenVersion());
        return new AuthResponse(token, UserResponse.from(user), recoveryCode);
    }

    /** Usernames are case-insensitive. */
    public static String normalizeUsername(String username) {
        return username.trim().toLowerCase(Locale.ROOT);
    }

    private static ApiException usernameTaken() {
        return ApiException.conflict("USERNAME_TAKEN", "Tên đăng nhập đã được sử dụng");
    }
}
