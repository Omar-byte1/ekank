package com.ebank.backend.service.transfer;

import com.ebank.backend.domain.account.AccountStatus;
import com.ebank.backend.domain.account.BankAccount;
import com.ebank.backend.domain.operation.BankOperation;
import com.ebank.backend.domain.operation.OperationType;
import com.ebank.backend.dto.transfer.TransferRequest;
import com.ebank.backend.exception.BusinessException;
import com.ebank.backend.repository.BankAccountRepository;
import com.ebank.backend.repository.BankOperationRepository;
import com.ebank.backend.service.security.CurrentUserService;
import java.time.Instant;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TransferServiceImpl implements TransferService {

    private final BankAccountRepository bankAccountRepository;
    private final BankOperationRepository bankOperationRepository;
    private final CurrentUserService currentUserService;

    @Override
    @SuppressWarnings("null")
    @Transactional
    public void performTransfer(TransferRequest request) {
        BankAccount source = bankAccountRepository
                .findById(request.sourceAccountId())
                .orElseThrow(() -> new BusinessException("Compte source introuvable"));

        UUID currentClientId = currentUserService.getCurrentClient().getId();
        if (!source.getClient().getId().equals(currentClientId)) {
            throw new BusinessException("Ce compte ne vous appartient pas");
        }

        validateAccountStatus(source);

        BankAccount destination = bankAccountRepository
                .findByRib(request.destinationRib())
                .orElseThrow(() -> new BusinessException("Compte destinataire introuvable"));
        if (destination.getId().equals(source.getId())) {
            throw new BusinessException("Le RIB destinataire doit etre different du compte source");
        }
        validateAccountStatus(destination);

        if (source.getBalance().compareTo(request.amount()) < 0) {
            throw new BusinessException("Solde insuffisant pour effectuer le virement");
        }

        source.setBalance(source.getBalance().subtract(request.amount()));
        destination.setBalance(destination.getBalance().add(request.amount()));

        bankAccountRepository.save(source);
        bankAccountRepository.save(destination);

        Instant now = Instant.now();
        BankOperation debit = BankOperation.builder()
                .account(source)
                .type(OperationType.DEBIT)
                .label("Virement emetteur - " + request.reason())
            .amount(request.amount())
                .operationDate(now)
                .build();

        BankOperation credit = BankOperation.builder()
                .account(destination)
                .type(OperationType.CREDIT)
                .label("Virement destinataire - " + request.reason())
                .amount(request.amount())
                .operationDate(now)
                .build();

        bankOperationRepository.save(debit);
        bankOperationRepository.save(credit);
    }

    private void validateAccountStatus(BankAccount account) {
        if (account.getStatus() == AccountStatus.BLOQUE || account.getStatus() == AccountStatus.CLOTURE) {
            throw new BusinessException("Le compte doit etre ouvert pour effectuer cette operation");
        }
    }
}