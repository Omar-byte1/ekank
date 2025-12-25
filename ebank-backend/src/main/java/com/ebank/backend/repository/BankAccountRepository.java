package com.ebank.backend.repository;

import com.ebank.backend.domain.account.BankAccount;
import com.ebank.backend.domain.client.Client;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BankAccountRepository extends JpaRepository<BankAccount, UUID> {

    boolean existsByRib(String rib);

    Optional<BankAccount> findByRib(String rib);

    List<BankAccount> findByClientOrderByUpdatedAtDesc(Client client);

    List<BankAccount> findByClientId(UUID clientId);

    Optional<BankAccount> findByIdAndClientId(UUID accountId, UUID clientId);
}