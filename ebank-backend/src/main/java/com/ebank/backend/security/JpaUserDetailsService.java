package com.ebank.backend.security;

import com.ebank.backend.repository.UserAccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class JpaUserDetailsService implements UserDetailsService {

    private final UserAccountRepository userAccountRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userAccountRepository
                .findByUsername(username)
                .map(userAccount ->
                        User.withUsername(userAccount.getUsername())
                                .password(userAccount.getPassword())
                                .roles(userAccount.getRole().name())
                                .disabled(!userAccount.isEnabled())
                                .build())
                .orElseThrow(() -> new UsernameNotFoundException("Login ou mot de passe errones"));
    }
}