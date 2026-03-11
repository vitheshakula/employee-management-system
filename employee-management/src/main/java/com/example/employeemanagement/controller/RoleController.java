package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.ApiResponse;
import com.example.employeemanagement.dto.RoleRequestDTO;
import com.example.employeemanagement.entity.Role;
import com.example.employeemanagement.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/roles")
@RequiredArgsConstructor
public class RoleController {

    private final RoleRepository roleRepository;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Role>> createRole(
            @RequestBody RoleRequestDTO request) {

        if (roleRepository.existsByName(request.getName())) {
            throw new RuntimeException("Role already exists");
        }

        Role role = new Role();
        role.setName(request.getName());

        Role saved = roleRepository.save(role);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.<Role>builder()
                        .success(true)
                        .data(saved)
                        .message("Role created successfully")
                        .timestamp(LocalDateTime.now())
                        .build());
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','HR','HR_MANAGER')")
    public ResponseEntity<ApiResponse<List<Role>>> getAllRoles() {

        return ResponseEntity.ok(
                ApiResponse.<List<Role>>builder()
                        .success(true)
                        .data(roleRepository.findAll())
                        .message("Roles fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }
}
