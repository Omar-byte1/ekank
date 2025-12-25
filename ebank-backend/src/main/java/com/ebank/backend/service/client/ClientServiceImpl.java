package com.ebank.backend.service.client;

import com.ebank.backend.domain.client.Client;
import com.ebank.backend.domain.user.UserAccount;
import com.ebank.backend.domain.user.UserRole;
import com.ebank.backend.dto.client.ClientResponse;
import com.ebank.backend.dto.client.CreateClientRequest;
import com.ebank.backend.exception.BusinessException;
import com.ebank.backend.exception.ResourceNotFoundException;
import com.ebank.backend.repository.ClientRepository;
import com.ebank.backend.repository.UserAccountRepository;
import com.ebank.backend.service.notification.CredentialNotificationService;
import com.ebank.backend.util.PasswordGenerator;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;
    private final CredentialNotificationService notificationService;

    @Override
    @SuppressWarnings("null")
    @Transactional
    public ClientResponse createClient(CreateClientRequest request) {
        if (clientRepository.existsByIdentityNumber(request.identityNumber())) {
            throw new BusinessException("Le numero d'identite doit etre unique");
        }
        if (clientRepository.existsByEmailIgnoreCase(request.email())
            || userAccountRepository.existsByEmailIgnoreCase(request.email())) {
            throw new BusinessException("Cette adresse mail est deja utilisee");
        }
        if (userAccountRepository.existsByUsernameIgnoreCase(request.identityNumber())) {
            throw new BusinessException("Le login genere existe deja, merci de verifier le numero");
        }

        String rawPassword = PasswordGenerator.generate(12);
        UserAccount userAccount = UserAccount.builder()
                .username(request.identityNumber())
                .password(passwordEncoder.encode(rawPassword))
                .email(request.email())
                .role(UserRole.CLIENT)
                .enabled(true)
                .build();

        Client client = Client.builder()
                .identityNumber(request.identityNumber())
                .firstName(request.firstName())
                .lastName(request.lastName())
                .birthDate(request.birthDate())
                .email(request.email())
                .postalAddress(request.postalAddress())
                .userAccount(userAccount)
                .build();

        userAccount.setClient(client);
        Client saved = Objects.requireNonNull(clientRepository.save(client));

        notificationService.sendCredentials(request.email(), userAccount.getUsername(), rawPassword);

        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ClientResponse> listClients() {
        Sort sort = Sort.by(Sort.Order.asc("lastName"), Sort.Order.asc("firstName"));
        return clientRepository.findAll(sort)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ClientResponse getClient(UUID clientId) {
        UUID safeId = Objects.requireNonNull(clientId, "clientId ne peut pas etre null");
        return clientRepository.findById(safeId)
                .map(this::mapToResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Client introuvable"));
    }

    private ClientResponse mapToResponse(Client client) {
        return new ClientResponse(
                client.getId(),
                client.getIdentityNumber(),
                client.getFirstName(),
                client.getLastName(),
                client.getBirthDate(),
                client.getEmail(),
                client.getPostalAddress(),
                client.getUserAccount().getUsername());
    }
}