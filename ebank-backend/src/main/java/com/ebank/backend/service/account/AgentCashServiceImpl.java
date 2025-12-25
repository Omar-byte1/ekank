package com.ebank.backend.service.account;

import com.ebank.backend.domain.account.AccountStatus;
import com.ebank.backend.domain.account.BankAccount;
import com.ebank.backend.domain.operation.BankOperation;
import com.ebank.backend.domain.operation.OperationType;
import com.ebank.backend.dto.account.BankAccountResponse;
import com.ebank.backend.dto.account.CashOperationRequest;
import com.ebank.backend.exception.BusinessException;
import com.ebank.backend.exception.ResourceNotFoundException;
import com.ebank.backend.repository.BankAccountRepository;
import com.ebank.backend.repository.BankOperationRepository;
import java.math.BigDecimal;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AgentCashServiceImpl implements AgentCashService {

    private final BankAccountRepository bankAccountRepository;
    private final BankOperationRepository bankOperationRepository;

    @Override
    @Transactional
    public BankAccountResponse deposit(CashOperationRequest request) {
        BankAccount account = loadAccount(request.accountRib());
        validateAccountStatus(account);
        applyAmount(account, request.amount(), OperationType.CREDIT, buildLabel("Depot agence", request.reason()));
        return mapToResponse(account);
    }

    @Override
    @Transactional
    public BankAccountResponse withdraw(CashOperationRequest request) {
        BankAccount account = loadAccount(request.accountRib());
        validateAccountStatus(account);
        if (account.getBalance().compareTo(request.amount()) < 0) {
            throw new BusinessException("Solde insuffisant pour effectuer le retrait");
        }
        applyAmount(account, request.amount().negate(), OperationType.DEBIT, buildLabel("Retrait agence", request.reason()));
        return mapToResponse(account);
    }

    private BankAccount loadAccount(String rib) {
        return bankAccountRepository
                .findByRib(rib)
                .orElseThrow(() -> new ResourceNotFoundException("Compte introuvable"));
    }

    private void validateAccountStatus(BankAccount account) {
        if (account.getStatus() == AccountStatus.BLOQUE || account.getStatus() == AccountStatus.CLOTURE) {
            throw new BusinessException("Le compte doit etre ouvert pour effectuer cette operation");
        }
    }

    private void applyAmount(BankAccount account, BigDecimal amountDelta, OperationType operationType, String label) {
        account.setBalance(account.getBalance().add(amountDelta));
        bankAccountRepository.save(account);

        BigDecimal absoluteAmount = amountDelta.abs();
        BankOperation operation = BankOperation.builder()
                .account(account)
                .type(operationType)
                .label(label)
                .amount(absoluteAmount)
                .operationDate(Instant.now())
                .build();
        bankOperationRepository.save(operation);
    }

    private String buildLabel(String prefix, String reason) {
        if (reason == null || reason.isBlank()) {
            return prefix;
        }
        return prefix + " - " + reason.trim();
    }

    private BankAccountResponse mapToResponse(BankAccount account) {
        return new BankAccountResponse(
                account.getId(),
                account.getRib(),
                account.getBalance(),
                account.getStatus(),
                account.getClient().getId(),
                account.getClient().getFirstName() + " " + account.getClient().getLastName());
    }
}
