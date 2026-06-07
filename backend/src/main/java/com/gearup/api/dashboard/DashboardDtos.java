package com.gearup.api.dashboard;

import java.util.List;

public final class DashboardDtos {
  private DashboardDtos() {
  }

  public record DashboardResponse(String role, String title, String intro, List<DashboardStat> stats) {
  }

  public record DashboardStat(String label, int value) {
  }
}
