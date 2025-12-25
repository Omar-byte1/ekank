package com.ebank.backend.service.security;

import com.ebank.backend.domain.client.Client;
import com.ebank.backend.domain.user.UserAccount;
import com.ebank.backend.exception.UnauthorizedAccessException;
import com.ebank.backend.repository.UserAccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CurrentUserService {

    private final UserAccountRepository userAccountRepository;

    public UserAccount getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null
                || !authentication.isAuthenticated()
                || authentication instanceof AnonymousAuthenticationToken) {
            throw new UnauthorizedAccessException("Session invalide, veuillez vous authentifier");
        }
        return userAccountRepository
                .findByUsername(authentication.getName())
                .orElseThrow(() -> new UnauthorizedAccessException("Session invalide, veuillez vous authentifier"));
    }

    public Client getCurrentClient() {
        UserAccount account = getCurrentUser();
        Client client = account.getClient();
        if (client == null) {
            throw new UnauthorizedAccessException("Profil client requis pour cette fonctionnalite");
        }
        return client;
    }
}