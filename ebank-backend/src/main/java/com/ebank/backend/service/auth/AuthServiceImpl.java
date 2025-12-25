package com.ebank.backend.service.auth;

import com.ebank.backend.domain.user.UserAccount;
import com.ebank.backend.dto.auth.AuthRequest;
import com.ebank.backend.dto.auth.AuthResponse;
import com.ebank.backend.dto.auth.ChangePasswordRequest;
import com.ebank.backend.exception.BusinessException;
import com.ebank.backend.repository.UserAccountRepository;
import com.ebank.backend.security.JwtService;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final UserAccountRepository userAccountRepository;

    @Override
    public AuthResponse authenticate(AuthRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.username(), request.password()));

            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String token = jwtService.generateToken(userDetails);
            Instant expiresAt = jwtService.extractExpiration(token);

            UserAccount account = userAccountRepository
                    .findByUsername(userDetails.getUsername())
                    .orElseThrow(() -> new BusinessException("Login ou mot de passe errones"));

            String fullName = account.getClient() != null
                    ? account.getClient().getFirstName() + " " + account.getClient().getLastName()
                    : account.getUsername();

            return new AuthResponse(token, expiresAt, account.getRole().name(), fullName, account.getEmail());
        } catch (BadCredentialsException ex) {
            throw new BusinessException("Login ou mot de passe errones");
        }
    }

    @Override
    @Transactional
    public void changePassword(ChangePasswordRequest request, UserAccount userAccount) {
        if (!passwordEncoder.matches(request.currentPassword(), userAccount.getPassword())) {
            throw new BusinessException("Login ou mot de passe errones");
        }

        userAccount.setPassword(passwordEncoder.encode(request.newPassword()));
        userAccountRepository.save(userAccount);
    }
}