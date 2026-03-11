package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.DashboardResponseDTO;
import com.example.employeemanagement.entity.*;
import com.example.employeemanagement.repository.*;
import com.example.employeemanagement.entity.AppUser;
import com.example.employeemanagement.repository.AppUserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final LeaveRequestRepository leaveRepository;
    private final AppUserRepository userRepository;

    public DashboardResponseDTO getDashboard() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String username = authentication.getName();

        AppUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean isAdmin = user.getRoles().stream()
                .anyMatch(r -> r.getName().equals("ROLE_ADMIN"));

        boolean isManager = user.getRoles().stream()
                .anyMatch(r ->
                        r.getName().equals("ROLE_MANAGER") ||
                                r.getName().equals("ROLE_TEAM_LEAD")
                );

        Employee employee = employeeRepository
                .findByUserIdAndEmploymentStatusNot(
                        user.getId(),
                        EmploymentStatus.TERMINATED
                ).orElse(null);

        long totalEmployees = 0;
        long totalDepartments = 0;
        long myTeamCount = 0;
        long myPendingLeaves = 0;
        long totalPendingLeaves = 0;

        if (isAdmin) {
            totalEmployees =
                    employeeRepository.countByEmploymentStatusNot(
                            EmploymentStatus.TERMINATED
                    );

            totalDepartments =
                    departmentRepository.count();

            totalPendingLeaves =
                    leaveRepository.countByStatus(LeaveStatus.PENDING);
        }

        if (isManager && employee != null) {
            myTeamCount =
                    employeeRepository
                            .countByReportingManagerIdAndEmploymentStatusNot(
                                    employee.getId(),
                                    EmploymentStatus.TERMINATED
                            );

            myPendingLeaves =
                    leaveRepository
                            .countByEmployeeReportingManagerIdAndStatus(
                                    employee.getId(),
                                    LeaveStatus.PENDING
                            );
        }

        return DashboardResponseDTO.builder()
                .totalEmployees(totalEmployees)
                .totalDepartments(totalDepartments)
                .myTeamCount(myTeamCount)
                .myPendingLeaves(myPendingLeaves)
                .totalPendingLeaves(totalPendingLeaves)
                .build();
    }
}
