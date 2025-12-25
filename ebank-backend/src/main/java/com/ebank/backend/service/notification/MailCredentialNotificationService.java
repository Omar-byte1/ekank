package com.ebank.backend.service.notification;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class MailCredentialNotificationService implements CredentialNotificationService {

    private final ObjectProvider<JavaMailSender> mailSenderProvider;

    @Value("${spring.mail.username:}")
    private String defaultFrom;

    @Override
    public void sendCredentials(String email, String login, String rawPassword) {
        JavaMailSender sender = mailSenderProvider.getIfAvailable();
        if (sender == null || email == null || email.isBlank()) {
            log.info(
                    "Notification credentials - to: {}, login: {}, password: {}",
                    email,
                    login,
                    rawPassword);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Acces eBank");
        message.setText(String.format(
            "Bonjour,%n%nVotre acces eBank a ete cree.%nLogin : %s%nMot de passe provisoire : %s%n%nVeuillez le changer depuis l'application.",
            login,
            rawPassword));
        if (defaultFrom != null && !defaultFrom.isBlank()) {
            message.setFrom(defaultFrom);
        }
        log.info("Attempting to send email to {} for login {}", email, login);
        try {
            sender.send(message);
            log.info("Email sent successfully to {}", email);
        } catch (Exception e) {
            log.warn("Failed to send email to {}: {}", email, e.getMessage());
        }
    }
}