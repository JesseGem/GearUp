package com.gearup.api.auth;

import com.gearup.api.user.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.UUID;

public final class AuthDtos {
  private AuthDtos() {
  }

  public record RegisterRequest(
      @NotBlank @Size(min = 2, max = 80) String name,
      @NotBlank @Email @Size(max = 120) String email,
      @NotBlank @Size(min = 6, max = 100) String password) {
  }

  public record LoginRequest(
      @NotBlank @Email String email,
      @NotBlank String password) {
  }

  public record RoleRequest(Role role) {
  }

  public record UserResponse(UUID id, String name, String email, Role role) {
  }

  public record AuthResponse(String token, UserResponse user) {
  }
}
