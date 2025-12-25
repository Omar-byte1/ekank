package com.ebank.backend.controller;

import com.ebank.backend.dto.client.ClientResponse;
import com.ebank.backend.dto.client.CreateClientRequest;
import com.ebank.backend.service.client.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;

    @PostMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<ClientResponse> createClient(@Valid @RequestBody CreateClientRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(clientService.createClient(request));
    }

    @GetMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<List<ClientResponse>> listClients() {
        return ResponseEntity.ok(clientService.listClients());
    }

    @GetMapping("/{clientId}")
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<ClientResponse> getClient(@PathVariable UUID clientId) {
        return ResponseEntity.ok(clientService.getClient(clientId));
    }
}