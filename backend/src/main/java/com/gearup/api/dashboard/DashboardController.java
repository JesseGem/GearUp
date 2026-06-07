package com.gearup.api.dashboard;

import com.gearup.api.auth.AuthService;
import com.gearup.api.dashboard.DashboardDtos.DashboardResponse;
import com.gearup.api.user.UserAccount;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
  private final AuthService authService;
  private final DashboardService dashboardService;

  public DashboardController(AuthService authService, DashboardService dashboardService) {
    this.authService = authService;
    this.dashboardService = dashboardService;
  }

  @GetMapping
  public DashboardResponse dashboard(@RequestHeader("Authorization") String authorization) {
    UserAccount user = authService.findSessionUser(authorization)
        .orElseThrow(() -> new com.gearup.api.common.ApiException(
            org.springframework.http.HttpStatus.UNAUTHORIZED,
            "A valid session token is required."));
    return dashboardService.dashboardFor(user.getRole());
  }
}
