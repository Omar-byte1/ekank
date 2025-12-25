package com.ebank.backend.controller;

import com.ebank.backend.dto.account.BankAccountResponse;
import com.ebank.backend.dto.account.CreateAccountRequest;
import com.ebank.backend.dto.account.DashboardResponse;
import com.ebank.backend.dto.account.PagedOperationResponse;
import com.ebank.backend.service.account.AccountService;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @PostMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<BankAccountResponse> createAccount(@Valid @RequestBody CreateAccountRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(accountService.createAccount(request));
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<DashboardResponse> dashboard() {
        return ResponseEntity.ok(accountService.getDashboardForCurrentClient());
    }

    @GetMapping("/{accountId}/operations")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<PagedOperationResponse> operations(
            @PathVariable UUID accountId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(accountService.getOperations(accountId, page, size));
    }
}