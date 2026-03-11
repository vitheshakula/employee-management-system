package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.ApiResponse;
import com.example.employeemanagement.dto.DepartmentRequestDTO;
import com.example.employeemanagement.entity.Department;
import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.repository.DepartmentRepository;
import com.example.employeemanagement.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/departments")
@RequiredArgsConstructor
public class DepartmentController {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','HR_MANAGER')")
    public ResponseEntity<ApiResponse<Department>> create(
            @RequestBody DepartmentRequestDTO request) {

        if (departmentRepository.existsByName(request.getName())) {
            throw new RuntimeException("Department already exists");
        }

        Department department = new Department();
        department.setName(request.getName());
        department.setBudget(request.getBudget());
        department.setLocation(request.getLocation());

        if (request.getDepartmentHeadId() != null) {
            Employee head = employeeRepository.findById(request.getDepartmentHeadId())
                    .orElseThrow(() -> new RuntimeException("Department head not found"));
            department.setDepartmentHead(head);
        }

        Department saved = departmentRepository.save(department);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.<Department>builder()
                        .success(true)
                        .data(saved)
                        .message("Department created successfully")
                        .timestamp(LocalDateTime.now())
                        .build());
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('EMPLOYEE','TEAM_LEAD','MANAGER','HR','HR_MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<List<Department>>> getAll() {

        return ResponseEntity.ok(
                ApiResponse.<List<Department>>builder()
                        .success(true)
                        .data(departmentRepository.findAll())
                        .message("Departments fetched successfully")
                        .timestamp(LocalDateTime.now())
                        .build()
        );
    }
}
