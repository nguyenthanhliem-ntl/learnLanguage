package com.vocab.user.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "USERS")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID")
    private Long id;

    @Column(name = "USERNAME", nullable = false, length = 50)
    private String username;

    @Column(name = "PASSWORD_HASH", nullable = false, length = 100)
    private String passwordHash;

    @Column(name = "DAILY_GOAL", nullable = false)
    private Integer dailyGoal;

    @Column(name = "CREATED_AT", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** Carried by every JWT ("ver" claim); incremented to revoke the tokens issued so far (V11). */
    @Column(name = "TOKEN_VERSION", nullable = false)
    private int tokenVersion;

    /** BCrypt hash of the account recovery code (V14); null until one is generated. */
    @Column(name = "RECOVERY_CODE_HASH", length = 100)
    private String recoveryCodeHash;

    protected User() {
    }

    public User(String username, String passwordHash, int dailyGoal, LocalDateTime createdAt) {
        this.username = username;
        this.passwordHash = passwordHash;
        this.dailyGoal = dailyGoal;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public int getTokenVersion() {
        return tokenVersion;
    }

    /** Every token issued before stops working (the filter compares its "ver" with this value). */
    public void revokeTokens() {
        tokenVersion++;
    }

    public String getRecoveryCodeHash() {
        return recoveryCodeHash;
    }

    public void setRecoveryCodeHash(String recoveryCodeHash) {
        this.recoveryCodeHash = recoveryCodeHash;
    }

    public Integer getDailyGoal() {
        return dailyGoal;
    }

    public void setDailyGoal(Integer dailyGoal) {
        this.dailyGoal = dailyGoal;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
