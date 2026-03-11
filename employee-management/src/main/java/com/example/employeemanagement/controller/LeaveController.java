package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.ApiResponse;
import com.example.employeemanagement.dto.LeaveRequestDTO;
import com.example.employeemanagement.dto.LeaveResponseDTO;
import com.example.employeemanagement.service.LeaveService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/leave")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveService leaveService;

    // ===============================
    // APPLY LEAVE
    // ===============================
    @PostMapping
    @PreAuthorize("hasAnyRole('EMPLOYEE','TEAM_LEAD','MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<LeaveResponseDTO>> applyLeave(
            @Valid @RequestBody LeaveRequestDTO request) {

        LeaveResponseDTO leave = leaveService.applyLeave(request);

        return ResponseEntity.ok(
                ApiResponse.<LeaveResponseDTO>builder()
                        .success(true)
                        .data(leave)
                        .message("Leave applied successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ===============================
    // MY LEAVES
    // ===============================
    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('EMPLOYEE','TEAM_LEAD','MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<List<LeaveResponseDTO>>> getMyLeaves() {

        List<LeaveResponseDTO> leaves =
                leaveService.getMyLeaves();

        return ResponseEntity.ok(
                ApiResponse.<List<LeaveResponseDTO>>builder()
                        .success(true)
                        .data(leaves)
                        .message("My leaves fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ===============================
    // TEAM LEAVES
    // ===============================
    @GetMapping("/team")
    @PreAuthorize("hasAnyRole('MANAGER','TEAM_LEAD','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<List<LeaveResponseDTO>>> getTeamLeaves() {

        List<LeaveResponseDTO> leaves =
                leaveService.getTeamLeaves();

        return ResponseEntity.ok(
                ApiResponse.<List<LeaveResponseDTO>>builder()
                        .success(true)
                        .data(leaves)
                        .message("Team leaves fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ===============================
    // APPROVE
    // ===============================
    @PutMapping("/{id}/approve")
    @PreAuthorize("hasAnyRole('MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<LeaveResponseDTO>> approveLeave(
            @PathVariable Long id) {

        LeaveResponseDTO leave =
                leaveService.approveLeave(id);

        return ResponseEntity.ok(
                ApiResponse.<LeaveResponseDTO>builder()
                        .success(true)
                        .data(leave)
                        .message("Leave approved successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ===============================
    // REJECT
    // ===============================
    @PutMapping("/{id}/reject")
    @PreAuthorize("hasAnyRole('MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<LeaveResponseDTO>> rejectLeave(
            @PathVariable Long id) {

        LeaveResponseDTO leave =
                leaveService.rejectLeave(id);

        return ResponseEntity.ok(
                ApiResponse.<LeaveResponseDTO>builder()
                        .success(true)
                        .data(leave)
                        .message("Leave rejected successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }
}