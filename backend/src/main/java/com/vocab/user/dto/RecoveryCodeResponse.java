package com.vocab.user.dto;

/** A newly issued recovery code, returned once; the server keeps only its hash. */
public record RecoveryCodeResponse(String recoveryCode) {
}
