package com.vocab.user.service;

import java.util.Set;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vocab.auth.dto.AuthResponse;
import com.vocab.auth.service.AuthService;
import com.vocab.auth.service.RecoveryCodes;
import com.vocab.common.ApiException;
import com.vocab.common.Passwords;
import com.vocab.config.JwtService;
import com.vocab.config.TokenVersionCache;
import com.vocab.user.dto.ChangePasswordRequest;
import com.vocab.user.dto.DeleteAccountRequest;
import com.vocab.user.dto.PasswordConfirmRequest;
import com.vocab.user.dto.RecoveryCodeResponse;
import com.vocab.user.dto.UpdateSettingsRequest;
import com.vocab.user.dto.UserResponse;
import com.vocab.user.entity.User;
import com.vocab.user.repository.UserRepository;

@Service
public class UserService {

    public static final int DEFAULT_DAILY_GOAL = 20;
    public static final Set<Integer> ALLOWED_DAILY_GOALS = Set.of(10, 20, 30, 50);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final TokenVersionCache tokenVersions;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService,
                       TokenVersionCache tokenVersions) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.tokenVersions = tokenVersions;
    }

    /**
     * Changes the password and revokes every token issued so far (other devices are signed out).
     * Returns a new token for the current session so the user stays signed in here.
     */
    @Transactional
    public AuthResponse changePassword(Long userId, ChangePasswordRequest request) {
        User user = findUserWithPassword(userId, request.currentPassword());
        if (request.currentPassword().equals(request.newPassword())) {
            throw ApiException.badRequest("SAME_PASSWORD", "Mật khẩu mới phải khác mật khẩu hiện tại");
        }
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        user.revokeTokens();
        tokenVersions.evictAfterCommit(userId);
        return new AuthResponse(jwtService.generate(user.getId(), user.getUsername(), user.getTokenVersion()),
                UserResponse.from(user));
    }

    @Transactional(readOnly = true)
    public UserResponse getMe(Long userId) {
        return UserResponse.from(findUser(userId));
    }

    @Transactional
    public UserResponse updateSettings(Long userId, UpdateSettingsRequest request) {
        if (!ALLOWED_DAILY_GOALS.contains(request.dailyGoal())) {
            throw ApiException.badRequest("INVALID_DAILY_GOAL", "Số từ mới mỗi ngày chỉ được chọn 10, 20, 30 hoặc 50");
        }
        User user = findUser(userId);
        user.setDailyGoal(request.dailyGoal());
        return UserResponse.from(user);
    }

    /** Issues a new recovery code (the previous one stops working); asks for the current password first. */
    @Transactional
    public RecoveryCodeResponse regenerateRecoveryCode(Long userId, PasswordConfirmRequest request) {
        User user = findUserWithPassword(userId, request.currentPassword());
        return new RecoveryCodeResponse(RecoveryCodes.issue(passwordEncoder, user));
    }

    /**
     * Deletes the account for good: words, progress, study log, settings and skill results go with it
     * (ON DELETE CASCADE). Tokens of every device stop working (the user no longer exists).
     */
    @Transactional
    public void deleteAccount(Long userId, DeleteAccountRequest request) {
        User user = findUserWithPassword(userId, request.currentPassword());
        if (!user.getUsername().equals(AuthService.normalizeUsername(request.username()))) {
            throw ApiException.badRequest("USERNAME_MISMATCH", "Tên đăng nhập gõ lại không khớp với tài khoản");
        }
        userRepository.delete(user);
        userRepository.flush();
        tokenVersions.evictAfterCommit(userId);
    }

    /** 400 rather than 401 on a wrong password: it does not mean the session expired. */
    private User findUserWithPassword(Long userId, String password) {
        User user = findUser(userId);
        if (!Passwords.matches(passwordEncoder, password, user.getPasswordHash())) {
            throw ApiException.badRequest("WRONG_PASSWORD", "Mật khẩu hiện tại không đúng");
        }
        return user;
    }

    private User findUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> ApiException.notFound("Không tìm thấy tài khoản"));
    }
}
