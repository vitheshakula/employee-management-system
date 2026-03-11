package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.LeaveRequestDTO;
import com.example.employeemanagement.dto.LeaveResponseDTO;
import com.example.employeemanagement.entity.*;
import com.example.employeemanagement.exception.ConflictException;
import com.example.employeemanagement.exception.ResourceNotFoundException;
import com.example.employeemanagement.repository.EmployeeRepository;
import com.example.employeemanagement.repository.LeaveRequestRepository;
import com.example.employeemanagement.entity.AppUser;
import com.example.employeemanagement.repository.AppUserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeaveService {

    private final LeaveRequestRepository leaveRepository;
    private final EmployeeRepository employeeRepository;
    private final AppUserRepository userRepository;

    // ===============================
    // APPLY LEAVE
    // ===============================
    public LeaveResponseDTO applyLeave(LeaveRequestDTO request) {

        Employee employee = getCurrentEmployee();

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new ConflictException("End date cannot be before start date");
        }

        LeaveRequest leave = new LeaveRequest();
        leave.setEmployee(employee);
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus(LeaveStatus.PENDING);

        LeaveRequest saved = leaveRepository.save(leave);

        return mapToDTO(saved);
    }

    // ===============================
    // MY LEAVES
    // ===============================
    public List<LeaveResponseDTO> getMyLeaves() {

        Employee employee = getCurrentEmployee();

        return leaveRepository.findByEmployeeId(employee.getId())
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    // ===============================
    // TEAM LEAVES
    // ===============================
    public List<LeaveResponseDTO> getTeamLeaves() {

        Employee manager = getCurrentEmployee();

        return leaveRepository
                .findByEmployeeReportingManagerId(manager.getId())
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    // ===============================
    // APPROVE
    // ===============================
    public LeaveResponseDTO approveLeave(Long leaveId) {

        Employee approver = getCurrentEmployee();

        LeaveRequest leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found"));

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new ConflictException("Leave is already processed");
        }

        if (!canApprove(approver, leave.getEmployee())) {
            throw new ConflictException("You are not authorized to approve this leave");
        }

        leave.setStatus(LeaveStatus.APPROVED);
        leave.setApprovedBy(approver);
        leave.setApprovedAt(LocalDate.now());

        // Auto mark employee ON_LEAVE
        Employee employee = leave.getEmployee();
        employee.setEmploymentStatus(EmploymentStatus.ON_LEAVE);
        employeeRepository.save(employee);

        LeaveRequest updated = leaveRepository.save(leave);

        return mapToDTO(updated);
    }

    // ===============================
    // REJECT
    // ===============================
    public LeaveResponseDTO rejectLeave(Long leaveId) {

        Employee approver = getCurrentEmployee();

        LeaveRequest leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found"));

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new ConflictException("Leave is already processed");
        }

        if (!canApprove(approver, leave.getEmployee())) {
            throw new ConflictException("You are not authorized to reject this leave");
        }

        leave.setStatus(LeaveStatus.REJECTED);
        leave.setApprovedBy(approver);
        leave.setApprovedAt(LocalDate.now());

        LeaveRequest updated = leaveRepository.save(leave);

        return mapToDTO(updated);
    }

    // ===============================
    // APPROVAL RULE ENGINE
    // ===============================
    private boolean canApprove(Employee approver, Employee employee) {

        // Direct manager approval
        if (employee.getReportingManager() != null &&
                employee.getReportingManager().getId().equals(approver.getId())) {
            return true;
        }

        // HR / HR_MANAGER / ADMIN override (Business role)
        String roleName = approver.getRole().getName();

        return roleName.equalsIgnoreCase("HR")
                || roleName.equalsIgnoreCase("HR_MANAGER")
                || roleName.equalsIgnoreCase("ADMIN");
    }

    // ===============================
    // GET CURRENT EMPLOYEE
    // ===============================
    private Employee getCurrentEmployee() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String username = authentication.getName();

        AppUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return employeeRepository.findByUserIdAndEmploymentStatusNot(
                user.getId(),
                EmploymentStatus.TERMINATED
        ).orElseThrow(() ->
                new ResourceNotFoundException("Employee not linked to user"));
    }

    // ===============================
    // DTO MAPPER
    // ===============================
    private LeaveResponseDTO mapToDTO(LeaveRequest leave) {

        return LeaveResponseDTO.builder()
                .id(leave.getId())
                .employeeName(leave.getEmployee().getName())
                .startDate(leave.getStartDate())
                .endDate(leave.getEndDate())
                .reason(leave.getReason())
                .status(leave.getStatus())
                .approvedByName(
                        leave.getApprovedBy() != null
                                ? leave.getApprovedBy().getName()
                                : null
                )
                .approvedAt(leave.getApprovedAt())
                .build();
    }
}
