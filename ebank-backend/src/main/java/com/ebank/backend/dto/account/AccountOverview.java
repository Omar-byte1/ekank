package com.ebank.backend.dto.account;

import com.ebank.backend.domain.account.AccountStatus;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record AccountOverview(
        UUID accountId,
        String rib,
        BigDecimal balance,
        AccountStatus status,
        List<OperationSummary> recentOperations) {}