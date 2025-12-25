package com.ebank.backend.service.auth;

import com.ebank.backend.domain.user.UserAccount;
import com.ebank.backend.dto.auth.AuthRequest;
import com.ebank.backend.dto.auth.AuthResponse;
import com.ebank.backend.dto.auth.ChangePasswordRequest;

public interface AuthService {

    AuthResponse authenticate(AuthRequest request);

    void changePassword(ChangePasswordRequest request, UserAccount userAccount);
}