package com.ebank.backend.config;

import com.ebank.backend.domain.user.UserAccount;
import com.ebank.backend.domain.user.UserRole;
import com.ebank.backend.repository.UserAccountRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @SuppressWarnings("null")
    public void run(String... args) {
        ensureAgentExists("agent", "agent123", "agent@ebank.local");
        ensureAgentExists("agentx", "agentx123", "agentx@ebank.local");
    }

    @SuppressWarnings("null")
    private void ensureAgentExists(String username, String rawPassword, String email) {
        if (userAccountRepository.existsByUsernameIgnoreCase(username)) {
            return;
        }
        userAccountRepository.save(UserAccount.builder()
                .username(username)
                .password(passwordEncoder.encode(rawPassword))
                .email(email)
                .role(UserRole.AGENT_GUICHET)
                .enabled(true)
                .build());
        log.info("Default agent created with login '{}' and password '{}'", username, rawPassword);
    }
}