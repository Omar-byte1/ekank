package com.ebank.backend.controller;

import com.ebank.backend.domain.user.UserAccount;
import com.ebank.backend.dto.auth.AuthRequest;
import com.ebank.backend.dto.auth.AuthResponse;
import com.ebank.backend.dto.auth.ChangePasswordRequest;
import com.ebank.backend.dto.auth.UserProfileResponse;
import com.ebank.backend.service.auth.AuthService;
import com.ebank.backend.service.security.CurrentUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final CurrentUserService currentUserService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.authenticate(request));
    }

    @PostMapping("/change-password")
    public ResponseEntity<Void> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        UserAccount userAccount = currentUserService.getCurrentUser();
        authService.changePassword(request, userAccount);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> profile() {
        UserAccount userAccount = currentUserService.getCurrentUser();
        String fullName = userAccount.getClient() != null
                ? userAccount.getClient().getFirstName() + " " + userAccount.getClient().getLastName()
                : userAccount.getUsername();
        UserProfileResponse response = new UserProfileResponse(
                userAccount.getUsername(), userAccount.getRole().name(), fullName, userAccount.getEmail());
        return ResponseEntity.ok(response);
    }
}