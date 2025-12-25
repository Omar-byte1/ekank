package com.ebank.backend.service.client;

import com.ebank.backend.dto.client.ClientResponse;
import com.ebank.backend.dto.client.CreateClientRequest;
import java.util.List;
import java.util.UUID;

public interface ClientService {

    ClientResponse createClient(CreateClientRequest request);

    List<ClientResponse> listClients();

    ClientResponse getClient(UUID clientId);
}