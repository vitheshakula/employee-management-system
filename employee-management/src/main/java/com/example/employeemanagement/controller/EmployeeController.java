package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.*;
import com.example.employeemanagement.service.EmployeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    // ================= CREATE =================
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','HR','HR_MANAGER')")
    public ResponseEntity<ApiResponse<EmployeeResponseDTO>> createEmployee(
            @Valid @RequestBody EmployeeRequestDTO request) {

        EmployeeResponseDTO employee = employeeService.createEmployee(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.<EmployeeResponseDTO>builder()
                        .success(true)
                        .data(employee)
                        .message("Employee created successfully")
                        .timestamp(LocalDateTime.now())
                        .build());
    }

    // ================= GET ALL =================
    @GetMapping
    @PreAuthorize("hasAnyRole('EMPLOYEE','TEAM_LEAD','MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<PageResponseDTO<EmployeeResponseDTO>>> getAllEmployees(

            @RequestParam(required = false) String name,
            @RequestParam(required = false) Long departmentId,
            @RequestParam(required = false) Long roleId,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary,
            @RequestParam(required = false) String employmentStatus, // ✅ changed to String
            @RequestParam(required = false) Long reportingManagerId,

            @ParameterObject Pageable pageable
    ) {

        PageResponseDTO<EmployeeResponseDTO> employees =
                employeeService.getAllEmployees(
                        name,
                        departmentId,
                        roleId,
                        minSalary,
                        maxSalary,
                        employmentStatus != null
                                ? Enum.valueOf(
                                com.example.employeemanagement.entity.EmploymentStatus.class,
                                employmentStatus)
                                : null,
                        reportingManagerId,
                        pageable
                );

        return ResponseEntity.ok(
                ApiResponse.<PageResponseDTO<EmployeeResponseDTO>>builder()
                        .success(true)
                        .data(employees)
                        .message("Employees fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ================= GET TEAM =================
    @GetMapping("/team")
    @PreAuthorize("hasAnyRole('MANAGER','TEAM_LEAD','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<TeamResponseDTO>> getMyTeam() {

        TeamResponseDTO team = employeeService.getMyTeam();

        return ResponseEntity.ok(
                ApiResponse.<TeamResponseDTO>builder()
                        .success(true)
                        .data(team)
                        .message("Team data fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ================= GET BY ID =================
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('EMPLOYEE','TEAM_LEAD','MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<EmployeeResponseDTO>> getEmployee(
            @PathVariable Long id) {

        EmployeeResponseDTO employee = employeeService.getEmployeeById(id);

        return ResponseEntity.ok(
                ApiResponse.<EmployeeResponseDTO>builder()
                        .success(true)
                        .data(employee)
                        .message("Employee fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ================= UPDATE =================
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','HR','HR_MANAGER')")
    public ResponseEntity<ApiResponse<EmployeeResponseDTO>> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequestDTO request) {

        EmployeeResponseDTO updated =
                employeeService.updateEmployee(id, request);

        return ResponseEntity.ok(
                ApiResponse.<EmployeeResponseDTO>builder()
                        .success(true)
                        .data(updated)
                        .message("Employee updated successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }

    // ================= DELETE =================
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','HR_MANAGER')")
    public ResponseEntity<ApiResponse<Object>> deleteEmployee(
            @PathVariable Long id) {

        employeeService.deleteEmployee(id);

        return ResponseEntity.ok(
                ApiResponse.builder()
                        .success(true)
                        .data(null)
                        .message("Employee terminated successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }
}