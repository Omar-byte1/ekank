package com.ebank.backend.dto.account;

import java.util.List;

public record DashboardResponse(String clientName, List<AccountOverview> accounts) {}