package com.gearup.api.dashboard;

import com.gearup.api.common.ApiException;
import com.gearup.api.dashboard.DashboardDtos.DashboardResponse;
import com.gearup.api.dashboard.DashboardDtos.DashboardStat;
import com.gearup.api.user.Role;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

  public DashboardResponse dashboardFor(Role role) {
    if (role == null) {
      throw new ApiException(HttpStatus.BAD_REQUEST, "Role is required before loading a dashboard.");
    }

    return switch (role) {
      case OWNER -> new DashboardResponse(
          "owner",
          "Welcome back, Owner",
          "Your dashboard helps you monitor jobs, vehicles, and team activity.",
          List.of(new DashboardStat("Active Jobs", 18), new DashboardStat("Vehicles", 24)));
      case DEALER -> new DashboardResponse(
          "dealer",
          "Dealer Dashboard",
          "View inventory, manage orders, and keep your dealership ready.",
          List.of(new DashboardStat("Open Orders", 42), new DashboardStat("New Leads", 12)));
      case MECHANIC -> new DashboardResponse(
          "mechanic",
          "Mechanic Dashboard",
          "Track jobs, access service histories, and stay on schedule.",
          List.of(new DashboardStat("Today's Tasks", 8), new DashboardStat("Pending Inspections", 5)));
      case TOWING -> new DashboardResponse(
          "towing",
          "Towing Dashboard",
          "Manage dispatches, track vehicles, and respond quickly to requests.",
          List.of(new DashboardStat("Active Dispatches", 6), new DashboardStat("Available Trucks", 3)));
    };
  }
}
