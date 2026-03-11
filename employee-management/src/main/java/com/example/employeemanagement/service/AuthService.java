package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.*;
import com.example.employeemanagement.exception.ConflictException;
import com.example.employeemanagement.exception.ResourceNotFoundException;
import com.example.employeemanagement.entity.AppRole;
import com.example.employeemanagement.entity.AppUser;
import com.example.employeemanagement.entity.RefreshToken;
import com.example.employeemanagement.repository.AppRoleRepository;
import com.example.employeemanagement.repository.AppUserRepository;
import com.example.employeemanagement.repository.RefreshTokenRepository;
import com.example.employeemanagement.security.JwtUtil;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthService {

    private static final Logger log =
            LoggerFactory.getLogger(AuthService.class);

    private final AppUserRepository appUserRepository;
    private final AppRoleRepository roleRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;
    private final AuthenticationManager authenticationManager;

    @Value("${jwt.refresh-expiration}")
    private long refreshExpirationMillis;

    // ================= REGISTER =================
    public AuthResponse register(RegisterRequest request) {

        if (appUserRepository.existsByUsername(request.getUsername())) {
            throw new ConflictException("Username already exists");
        }

        AppUser user = new AppUser();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        AppRole employeeRole = roleRepository.findByName("ROLE_EMPLOYEE")
                .orElseThrow(() ->
                        new ResourceNotFoundException("ROLE_EMPLOYEE not found"));

        user.setRoles(Set.of(employeeRole));
        appUserRepository.save(user);

        log.info("New user registered: {}", user.getUsername());

        return generateTokens(user);
    }

    // ================= LOGIN =================
    public AuthResponse login(LoginRequest request) {

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername(),
                            request.getPassword()
                    )
            );
        } catch (Exception ex) {
            throw new ConflictException("Invalid username or password");
        }

        AppUser user = appUserRepository
                .findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return generateTokens(user);
    }

    // ================= REFRESH =================
    public AuthResponse refresh(RefreshRequest request) {

        RefreshToken storedToken = refreshTokenRepository
                .findByToken(request.getRefreshToken())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Invalid refresh token"));

        if (storedToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            refreshTokenRepository.delete(storedToken);
            throw new ConflictException("Refresh token expired");
        }

        AppUser user = storedToken.getUser();

        return generateAccessTokenOnly(user, request.getRefreshToken());
    }

    // ================= LOGOUT =================
    public void logout(String refreshToken) {

        refreshTokenRepository.findByToken(refreshToken)
                .ifPresent(refreshTokenRepository::delete);

        log.info("User logged out successfully");
    }

    // ================= CHANGE PASSWORD =================
    public void changePassword(ChangePasswordRequest request) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String username = authentication.getName();

        AppUser user = appUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new ConflictException("Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setPasswordChangeRequired(false); // Mark password change as complete
        appUserRepository.save(user);

        log.info("Password changed successfully for {}", username);
    }

    // ================= TOKEN GENERATION =================
    private AuthResponse generateTokens(AppUser user) {

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(user.getUsername());

        String accessToken = jwtUtil.generateAccessToken(userDetails);
        String refreshToken = jwtUtil.generateRefreshToken(userDetails);

        refreshTokenRepository.deleteByUser(user);

        RefreshToken tokenEntity = RefreshToken.builder()
                .token(refreshToken)
                .user(user)
                .expiryDate(
                        LocalDateTime.now()
                                .plusSeconds(refreshExpirationMillis / 1000)
                )
                .build();

        refreshTokenRepository.save(tokenEntity);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .passwordChangeRequired(user.getPasswordChangeRequired())
                .build();
    }

    private AuthResponse generateAccessTokenOnly(AppUser user, String refreshToken) {

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(user.getUsername());

        String accessToken = jwtUtil.generateAccessToken(userDetails);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .passwordChangeRequired(user.getPasswordChangeRequired())
                .build();
    }
}