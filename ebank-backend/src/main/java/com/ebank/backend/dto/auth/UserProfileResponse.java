package com.ebank.backend.dto.auth;

public record UserProfileResponse(String username, String role, String fullName, String email) {}