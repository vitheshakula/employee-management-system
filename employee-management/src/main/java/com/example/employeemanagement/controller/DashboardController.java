package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.*;
import com.example.employeemanagement.service.DashboardService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    @PreAuthorize("hasAnyRole('EMPLOYEE','TEAM_LEAD','MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<DashboardResponseDTO>> getDashboard() {

        return ResponseEntity.ok(
                ApiResponse.<DashboardResponseDTO>builder()
                        .success(true)
                        .data(dashboardService.getDashboard())
                        .message("Dashboard data fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }
}
