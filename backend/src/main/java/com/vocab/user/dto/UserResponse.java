package com.vocab.user.dto;

import java.time.LocalDateTime;

import com.vocab.user.entity.User;

/** hasRecoveryCode: false for accounts created before recovery codes existed, so the Account page can ask for one. */
public record UserResponse(Long id, String username, int dailyGoal, LocalDateTime createdAt, boolean hasRecoveryCode) {

    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getUsername(), user.getDailyGoal(), user.getCreatedAt(),
                user.getRecoveryCodeHash() != null);
    }
}
