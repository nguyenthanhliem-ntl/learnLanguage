package com.vocab.user.dto;

import jakarta.validation.constraints.NotBlank;

/** The current password, asked again before a sensitive action (new recovery code). */
public record PasswordConfirmRequest(
        @NotBlank(message = "Vui lòng nhập mật khẩu hiện tại")
        String currentPassword) {
}
