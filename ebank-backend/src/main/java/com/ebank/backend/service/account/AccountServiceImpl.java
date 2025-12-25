package com.ebank.backend.service.account;

import com.ebank.backend.domain.account.AccountStatus;
import com.ebank.backend.domain.account.BankAccount;
import com.ebank.backend.domain.client.Client;
import com.ebank.backend.domain.operation.BankOperation;
import com.ebank.backend.dto.account.AccountOverview;
import com.ebank.backend.dto.account.BankAccountResponse;
import com.ebank.backend.dto.account.CreateAccountRequest;
import com.ebank.backend.dto.account.DashboardResponse;
import com.ebank.backend.dto.account.OperationSummary;
import com.ebank.backend.dto.account.PagedOperationResponse;
import com.ebank.backend.exception.BusinessException;
import com.ebank.backend.exception.ResourceNotFoundException;
import com.ebank.backend.repository.BankAccountRepository;
import com.ebank.backend.repository.BankOperationRepository;
import com.ebank.backend.repository.ClientRepository;
import com.ebank.backend.service.security.CurrentUserService;
import com.ebank.backend.util.RibValidator;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements AccountService {

    private final ClientRepository clientRepository;
    private final BankAccountRepository bankAccountRepository;
    private final BankOperationRepository bankOperationRepository;
    private final RibValidator ribValidator;
    private final CurrentUserService currentUserService;

        @Override
        @Transactional
        @SuppressWarnings("null")
        public BankAccountResponse createAccount(CreateAccountRequest request) {
        if (!ribValidator.isValid(request.rib())) {
            throw new BusinessException("Le RIB fourni est invalide");
        }
        if (bankAccountRepository.existsByRib(request.rib())) {
            throw new BusinessException("Ce RIB existe deja");
        }

        Client client = clientRepository
                .findByIdentityNumber(request.clientIdentityNumber())
                .orElseThrow(() -> new BusinessException("Le client doit exister"));

        BankAccount account = BankAccount.builder()
                .rib(request.rib())
                .balance(BigDecimal.ZERO)
                .status(AccountStatus.OUVERT)
                .client(client)
                .build();

        BankAccount saved = bankAccountRepository.save(account);
        return new BankAccountResponse(
                saved.getId(),
                saved.getRib(),
                saved.getBalance(),
                saved.getStatus(),
                client.getId(),
                client.getFirstName() + " " + client.getLastName());
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getDashboardForCurrentClient() {
        Client client = currentUserService.getCurrentClient();
        List<BankAccount> accounts = bankAccountRepository.findByClientOrderByUpdatedAtDesc(client);
        List<AccountOverview> overviews = accounts.stream()
                .map(account -> new AccountOverview(
                        account.getId(),
                        account.getRib(),
                        account.getBalance(),
                        account.getStatus(),
                        recentOperations(account.getId(), 10)))
                .toList();

        String clientName = client.getFirstName() + " " + client.getLastName();
        return new DashboardResponse(clientName, overviews);
    }

        @Override
        @Transactional(readOnly = true)
        @SuppressWarnings("null")
        public PagedOperationResponse getOperations(UUID accountId, int page, int size) {
        Client client = currentUserService.getCurrentClient();
        BankAccount account = bankAccountRepository
                .findById(accountId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte introuvable"));
        if (!account.getClient().getId().equals(client.getId())) {
            throw new BusinessException("Ce compte ne vous appartient pas");
        }

        Page<OperationSummary> summaries = bankOperationRepository
                .findByAccountIdOrderByOperationDateDesc(account.getId(), PageRequest.of(page, size))
                .map(this::toSummary);

        return new PagedOperationResponse(
                summaries.getContent(),
                summaries.getNumber(),
                summaries.getSize(),
                summaries.getTotalElements());
    }

    private List<OperationSummary> recentOperations(UUID accountId, int limit) {
        Page<OperationSummary> page = bankOperationRepository
                .findByAccountIdOrderByOperationDateDesc(accountId, PageRequest.of(0, limit))
                .map(this::toSummary);
        return page.getContent();
    }

        private OperationSummary toSummary(BankOperation operation) {
        return new OperationSummary(
                operation.getId(),
                operation.getLabel(),
                operation.getType(),
                operation.getOperationDate(),
                operation.getAmount());
    }
}