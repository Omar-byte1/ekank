package com.ebank.backend.dto.account;

import com.ebank.backend.domain.account.AccountStatus;
import java.math.BigDecimal;
import java.util.UUID;

public record BankAccountResponse(
        UUID id,
        String rib,
        BigDecimal balance,
        AccountStatus status,
        UUID clientId,
        String clientFullName) {}