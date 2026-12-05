package com.vocab.common.validation;

import static java.lang.annotation.ElementType.FIELD;
import static java.lang.annotation.ElementType.PARAMETER;
import static java.lang.annotation.ElementType.RECORD_COMPONENT;
import static java.lang.annotation.RetentionPolicy.RUNTIME;

import java.lang.annotation.Retention;
import java.lang.annotation.Target;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

/**
 * The string is at most {@link #value()} bytes in UTF-8. BCrypt only accepts passwords up to 72 bytes, and @Size counts
 * characters: a Vietnamese letter such as "ệ" takes 3 bytes, so about 25 accented characters already exceed the limit.
 */
@Target({FIELD, PARAMETER, RECORD_COMPONENT})
@Retention(RUNTIME)
@Constraint(validatedBy = MaxUtf8BytesValidator.class)
public @interface MaxUtf8Bytes {

    int value() default 72;

    String message() default "Mật khẩu quá dài (tối đa 72 byte; chữ có dấu tính 2–3 byte mỗi ký tự)";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
