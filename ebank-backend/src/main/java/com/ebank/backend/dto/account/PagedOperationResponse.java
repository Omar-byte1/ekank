package com.ebank.backend.dto.account;

import java.util.List;

public record PagedOperationResponse(
        List<OperationSummary> operations,
        int page,
        int size,
        long totalElements) {}