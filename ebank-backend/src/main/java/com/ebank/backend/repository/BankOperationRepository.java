package com.ebank.backend.repository;

import com.ebank.backend.domain.operation.BankOperation;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BankOperationRepository extends JpaRepository<BankOperation, UUID> {

    Page<BankOperation> findByAccountIdOrderByOperationDateDesc(UUID accountId, Pageable pageable);

    List<BankOperation> findTop10ByAccountClientIdOrderByCreatedAtDesc(UUID clientId);
}