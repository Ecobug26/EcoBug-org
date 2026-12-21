package com.ecobug.service;

import com.ecobug.dto.AuthResponse;
import com.ecobug.dto.LoginRequest;
import com.ecobug.dto.RefreshRequest;
import com.ecobug.dto.RegisterRequest;
import com.ecobug.entity.User;
import com.ecobug.exception.EmailAlreadyExistsException;
import com.ecobug.exception.InvalidCredentialsException;
import com.ecobug.repository.UserRepository;
import com.ecobug.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email already exists");
        }

        String sessionId = UUID.randomUUID().toString();

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .activeSessionId(sessionId)
                .build();

        userRepository.save(user);

        String accessToken = jwtService.generateAccessToken(user.getEmail(), sessionId);
        String refreshToken = jwtService.generateRefreshToken(user.getEmail(), sessionId);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String sessionId = UUID.randomUUID().toString();
        user.setActiveSessionId(sessionId);
        userRepository.save(user);

        String accessToken = jwtService.generateAccessToken(user.getEmail(), sessionId);
        String refreshToken = jwtService.generateRefreshToken(user.getEmail(), sessionId);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .build();
    }

    public AuthResponse refresh(RefreshRequest request) {
        String refreshToken = request.getRefreshToken();
        String email;
        String tokenSessionId;

        try {
            if (!jwtService.isTokenType(refreshToken, "refresh")) {
                throw new InvalidCredentialsException("Invalid refresh token");
            }
            email = jwtService.extractEmail(refreshToken);
            tokenSessionId = jwtService.extractSessionId(refreshToken);
        } catch (Exception e) {
            throw new InvalidCredentialsException("Invalid refresh token");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCredentialsException("User not found"));

        if (!jwtService.isTokenValid(refreshToken, user.getEmail())) {
            throw new InvalidCredentialsException("Invalid refresh token");
        }

        if (tokenSessionId == null || !tokenSessionId.equals(user.getActiveSessionId())) {
            throw new InvalidCredentialsException("SESSION_REVOKED");
        }

        String newAccessToken = jwtService.generateAccessToken(user.getEmail(), tokenSessionId);
        String newRefreshToken = jwtService.generateRefreshToken(user.getEmail(), tokenSessionId);

        return AuthResponse.builder()
                .accessToken(newAccessToken)
                .refreshToken(newRefreshToken)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .build();
    }

    public void logout(UUID userId) {
        userRepository.findById(userId).ifPresent(user -> {
            user.setActiveSessionId(null);
            userRepository.save(user);
        });
    }
}