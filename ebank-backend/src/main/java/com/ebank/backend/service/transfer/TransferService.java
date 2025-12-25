package com.ebank.backend.service.transfer;

import com.ebank.backend.dto.transfer.TransferRequest;

public interface TransferService {

    void performTransfer(TransferRequest request);
}