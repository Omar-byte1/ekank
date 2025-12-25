package com.ebank.backend.service.notification;

public interface CredentialNotificationService {

    void sendCredentials(String email, String login, String rawPassword);
}