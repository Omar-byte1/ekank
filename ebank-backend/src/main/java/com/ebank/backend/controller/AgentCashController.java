package com.ebank.backend.controller;

import com.ebank.backend.dto.account.BankAccountResponse;
import com.ebank.backend.dto.account.CashOperationRequest;
import com.ebank.backend.service.account.AgentCashService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/agent/cash")
@RequiredArgsConstructor
public class AgentCashController {

    private final AgentCashService agentCashService;

    @PostMapping("/deposit")
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<BankAccountResponse> deposit(@Valid @RequestBody CashOperationRequest request) {
        return ResponseEntity.ok(agentCashService.deposit(request));
    }

    @PostMapping("/withdraw")
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<BankAccountResponse> withdraw(@Valid @RequestBody CashOperationRequest request) {
        return ResponseEntity.ok(agentCashService.withdraw(request));
    }
}
