package com.gearup.api.auth;

import com.gearup.api.auth.AuthDtos.AuthResponse;
import com.gearup.api.auth.AuthDtos.LoginRequest;
import com.gearup.api.auth.AuthDtos.RegisterRequest;
import com.gearup.api.auth.AuthDtos.UserResponse;
import com.gearup.api.common.ApiException;
import com.gearup.api.user.Role;
import com.gearup.api.user.UserAccount;
import java.time.Instant;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
  private final Map<String, UserAccount> usersByEmail = new ConcurrentHashMap<>();
  private final Map<String, UUID> sessionUserIds = new ConcurrentHashMap<>();
  private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

  public AuthResponse register(RegisterRequest request) {
    String email = normalizeEmail(request.email());
    if (usersByEmail.containsKey(email)) {
      throw new ApiException(HttpStatus.CONFLICT, "An account with that email already exists.");
    }

    UserAccount user = new UserAccount(
        UUID.randomUUID(),
        request.name().trim(),
        email,
        passwordEncoder.encode(request.password()),
        null,
        Instant.now());
    usersByEmail.put(email, user);
    return createSession(user);
  }

  public AuthResponse login(LoginRequest request) {
    UserAccount user = usersByEmail.get(normalizeEmail(request.email()));
    if (user == null || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
      throw new ApiException(HttpStatus.UNAUTHORIZED, "Email or password is incorrect.");
    }

    return createSession(user);
  }

  public UserResponse currentUser(String token) {
    return toResponse(requireUser(token));
  }

  public UserResponse updateRole(String token, Role role) {
    if (role == null) {
      throw new ApiException(HttpStatus.BAD_REQUEST, "Role is required.");
    }

    UserAccount user = requireUser(token);
    user.setRole(role);
    return toResponse(user);
  }

  public void logout(String token) {
    sessionUserIds.remove(requireToken(token));
  }

  public Optional<UserAccount> findSessionUser(String token) {
    String parsedToken = requireToken(token);
    UUID userId = sessionUserIds.get(parsedToken);
    if (userId == null) {
      return Optional.empty();
    }

    return usersByEmail.values().stream()
        .filter(user -> user.getId().equals(userId))
        .findFirst();
  }

  private AuthResponse createSession(UserAccount user) {
    String token = UUID.randomUUID().toString();
    sessionUserIds.put(token, user.getId());
    return new AuthResponse(token, toResponse(user));
  }

  private UserAccount requireUser(String token) {
    return findSessionUser(token)
        .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "A valid session token is required."));
  }

  private String normalizeEmail(String email) {
    return email.trim().toLowerCase(Locale.ROOT);
  }

  private String requireToken(String authorizationHeader) {
    if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
      throw new ApiException(HttpStatus.UNAUTHORIZED, "A bearer token is required.");
    }
    return authorizationHeader.substring("Bearer ".length()).trim();
  }

  private UserResponse toResponse(UserAccount user) {
    return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole());
  }
}
