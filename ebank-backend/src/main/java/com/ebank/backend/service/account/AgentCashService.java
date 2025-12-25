package com.ebank.backend.service.account;

import com.ebank.backend.dto.account.BankAccountResponse;
import com.ebank.backend.dto.account.CashOperationRequest;

public interface AgentCashService {

    BankAccountResponse deposit(CashOperationRequest request);

    BankAccountResponse withdraw(CashOperationRequest request);
}
