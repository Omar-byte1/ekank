package com.ebank.backend.dto.account;

import com.ebank.backend.domain.operation.OperationType;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record OperationSummary(
        UUID id,
        String label,
        OperationType type,
        Instant date,
        BigDecimal amount) {}