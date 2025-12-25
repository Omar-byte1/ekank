package com.ebank.backend.dto.account;

import jakarta.validation.constraints.NotBlank;

public record CreateAccountRequest(
        @NotBlank(message = "Le RIB est obligatoire") String rib,
        @NotBlank(message = "Le numero d'identite du client est obligatoire") String clientIdentityNumber) {}