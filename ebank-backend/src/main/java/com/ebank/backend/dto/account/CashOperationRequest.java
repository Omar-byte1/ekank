package com.ebank.backend.dto.account;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record CashOperationRequest(
        @NotBlank(message = "Le RIB du compte est requis") String accountRib,
        @NotNull(message = "Le montant est requis")
        @DecimalMin(value = "0.01", inclusive = true, message = "Le montant doit etre superieur a zero")
        BigDecimal amount,
        @Size(max = 160, message = "Le motif doit contenir au maximum 160 caracteres") String reason) {
}
