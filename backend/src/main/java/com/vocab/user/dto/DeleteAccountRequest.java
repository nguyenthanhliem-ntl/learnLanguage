package com.vocab.user.dto;

import jakarta.validation.constraints.NotBlank;

/** Deleting the account asks for the current password and the username typed again. */
public record DeleteAccountRequest(
        @NotBlank(message = "Vui lòng nhập mật khẩu hiện tại")
        String currentPassword,

        @NotBlank(message = "Vui lòng gõ lại tên đăng nhập")
        String username) {
}
