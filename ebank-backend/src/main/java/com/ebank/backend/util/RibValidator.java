package com.ebank.backend.util;

import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

@Component
public class RibValidator {

    private static final Pattern RIB_PATTERN = Pattern.compile("^[A-Z0-9]{10,34}$");

    public boolean isValid(String rib) {
        return rib != null && RIB_PATTERN.matcher(rib.replaceAll("\\s+", "")).matches();
    }
}