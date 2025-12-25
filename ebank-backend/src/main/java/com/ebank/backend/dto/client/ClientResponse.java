package com.ebank.backend.dto.client;

import java.time.LocalDate;
import java.util.UUID;

public record ClientResponse(
        UUID id,
        String identityNumber,
        String firstName,
        String lastName,
        LocalDate birthDate,
        String email,
        String postalAddress,
        String generatedLogin) {}