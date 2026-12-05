package com.vocab.user.service;

import java.util.Set;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import com.vocab.auth.dto.AuthResponse;
import com.vocab.common.ApiException;
import com.vocab.common.Passwords;
import com.vocab.config.JwtService;
import com.vocab.config.TokenVersionCache;
import com.vocab.user.dto.ChangePasswordRequest;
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
        User user = findUser(userId);
        // 400 rather than 401: a wrong current password does not mean the session expired
        if (!Passwords.matches(passwordEncoder, request.currentPassword(), user.getPasswordHash())) {
            throw ApiException.badRequest("WRONG_PASSWORD", "Mật khẩu hiện tại không đúng");
        }
        if (request.currentPassword().equals(request.newPassword())) {
            throw ApiException.badRequest("SAME_PASSWORD", "Mật khẩu mới phải khác mật khẩu hiện tại");
        }
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        user.revokeTokens();
        // Evict after commit, otherwise a concurrent request could cache the old version again
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                tokenVersions.evict(userId);
            }
        });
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


    private User findUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> ApiException.notFound("Không tìm thấy tài khoản"));
    }
}
