package com.example.employeemanagement.dto;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployeeResponseDTO {

    private Long id;

    // ================= BASIC INFO =================
    private String employeeCode;
    private String name;
    private String email;
    private String designation;
    private LocalDate hireDate;
    private Double salary;

    // ================= STATUS =================
    private String employmentStatus; // ✅ Changed to String

    // ================= CONTACT =================
    private String phone;
    private String address;

    // ================= PERFORMANCE =================
    private Integer performanceRating;

    // ================= RELATIONSHIPS =================
    private String departmentName;
    private String roleName;
    private String reportingManagerName;

    // ================= TEMPORARY PASSWORD =================
    private String temporaryPassword;

    // ================= AUDIT =================
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}