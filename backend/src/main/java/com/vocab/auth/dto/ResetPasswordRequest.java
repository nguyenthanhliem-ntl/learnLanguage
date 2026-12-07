package com.vocab.auth.dto;

import com.vocab.common.validation.MaxUtf8Bytes;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ResetPasswordRequest(
        @NotBlank(message = "Vui lòng nhập tên đăng nhập")
        @Size(max = 50, message = "Tên đăng nhập dài tối đa 50 ký tự")
        String username,

        @NotBlank(message = "Vui lòng nhập mã khôi phục")
        @Size(max = 40, message = "Mã khôi phục không đúng định dạng")
        String recoveryCode,

        @NotBlank(message = "Vui lòng nhập mật khẩu mới")
        @Size(min = 6, max = 72, message = "Mật khẩu mới dài từ 6 đến 72 ký tự")
        @MaxUtf8Bytes
        String newPassword) {
}
