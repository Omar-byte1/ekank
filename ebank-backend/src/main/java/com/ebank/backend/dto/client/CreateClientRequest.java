package com.ebank.backend.dto.client;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record CreateClientRequest(
        @NotBlank(message = "Le nom est obligatoire") String lastName,
        @NotBlank(message = "Le prenom est obligatoire") String firstName,
        @NotBlank(message = "Le numero d'identite est obligatoire") String identityNumber,
        @NotNull(message = "La date d'anniversaire est obligatoire") LocalDate birthDate,
        @NotBlank(message = "L'adresse postale est obligatoire") String postalAddress,
        @Email(message = "Adresse mail invalide") @NotBlank(message = "L'adresse mail est obligatoire") String email) {}