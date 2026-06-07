package com.gearup.api.auth;

import com.gearup.api.auth.AuthDtos.AuthResponse;
import com.gearup.api.auth.AuthDtos.LoginRequest;
import com.gearup.api.auth.AuthDtos.RegisterRequest;
import com.gearup.api.auth.AuthDtos.RoleRequest;
import com.gearup.api.auth.AuthDtos.UserResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final AuthService authService;

  public AuthController(AuthService authService) {
    this.authService = authService;
  }

  @PostMapping("/register")
  @ResponseStatus(HttpStatus.CREATED)
  public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
    return authService.register(request);
  }

  @PostMapping("/login")
  public AuthResponse login(@Valid @RequestBody LoginRequest request) {
    return authService.login(request);
  }

  @GetMapping("/me")
  public UserResponse me(@RequestHeader("Authorization") String authorization) {
    return authService.currentUser(authorization);
  }

  @PutMapping("/role")
  public UserResponse updateRole(
      @RequestHeader("Authorization") String authorization,
      @RequestBody RoleRequest request) {
    return authService.updateRole(authorization, request.role());
  }

  @PostMapping("/logout")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void logout(@RequestHeader("Authorization") String authorization) {
    authService.logout(authorization);
  }
}
