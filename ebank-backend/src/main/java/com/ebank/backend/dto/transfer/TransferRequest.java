package com.ebank.backend.dto.transfer;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.UUID;

public record TransferRequest(
        @NotNull(message = "Le compte source est obligatoire") UUID sourceAccountId,
        @NotBlank(message = "Le RIB destinataire est obligatoire")
                @Size(min = 10, max = 34, message = "Le RIB doit contenir entre 10 et 34 caracteres")
                String destinationRib,
        @NotNull(message = "Le montant est obligatoire")
                @DecimalMin(value = "0.01", message = "Le montant doit etre positif")
                BigDecimal amount,
        @NotBlank(message = "Le motif est obligatoire") String reason) {}