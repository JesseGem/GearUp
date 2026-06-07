package com.gearup.api.user;

import java.time.Instant;
import java.util.UUID;

public class UserAccount {
  private final UUID id;
  private final String name;
  private final String email;
  private final String passwordHash;
  private Role role;
  private final Instant createdAt;

  public UserAccount(UUID id, String name, String email, String passwordHash, Role role, Instant createdAt) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.role = role;
    this.createdAt = createdAt;
  }

  public UUID getId() {
    return id;
  }

  public String getName() {
    return name;
  }

  public String getEmail() {
    return email;
  }

  public String getPasswordHash() {
    return passwordHash;
  }

  public Role getRole() {
    return role;
  }

  public void setRole(Role role) {
    this.role = role;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }
}
