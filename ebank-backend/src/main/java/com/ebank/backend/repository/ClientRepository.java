package com.ebank.backend.repository;

import com.ebank.backend.domain.client.Client;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, UUID> {

    boolean existsByIdentityNumber(String identityNumber);

    boolean existsByEmailIgnoreCase(String email);

    Optional<Client> findByIdentityNumber(String identityNumber);
}