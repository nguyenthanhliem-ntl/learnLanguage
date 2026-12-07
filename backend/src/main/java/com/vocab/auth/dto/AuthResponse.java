package com.vocab.auth.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.vocab.user.dto.UserResponse;

/** recoveryCode is only sent when a new code was just issued (sign-up, password reset); it is shown once. */
@JsonInclude(JsonInclude.Include.NON_NULL)
public record AuthResponse(String token, UserResponse user, String recoveryCode) {

    public AuthResponse(String token, UserResponse user) {
        this(token, user, null);
    }
}
