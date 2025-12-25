package com.ebank.backend.service.account;

import com.ebank.backend.dto.account.BankAccountResponse;
import com.ebank.backend.dto.account.CreateAccountRequest;
import com.ebank.backend.dto.account.DashboardResponse;
import com.ebank.backend.dto.account.PagedOperationResponse;
import java.util.UUID;

public interface AccountService {

    BankAccountResponse createAccount(CreateAccountRequest request);

    DashboardResponse getDashboardForCurrentClient();

    PagedOperationResponse getOperations(UUID accountId, int page, int size);
}