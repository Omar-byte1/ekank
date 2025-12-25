package com.ebank.backend.dto.auth;

import java.time.Instant;

public record AuthResponse(
        String token,
        Instant expiresAt,
        String profile,
        String fullName,
        String email) {}