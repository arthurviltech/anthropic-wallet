package com.arthur.wallet.controller;

import com.arthur.wallet.dto.SummaryResponse;
import com.arthur.wallet.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService service;

    public DashboardController(DashboardService service) { this.service = service; }

    @GetMapping("/summary")
    public SummaryResponse summary() { return service.summary(); }
}
