package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.*;
import com.example.employeemanagement.entity.*;
import com.example.employeemanagement.exception.ConflictException;
import com.example.employeemanagement.exception.ResourceNotFoundException;
import com.example.employeemanagement.repository.*;
import com.example.employeemanagement.entity.AppRole;
import com.example.employeemanagement.entity.AppUser;
import com.example.employeemanagement.repository.AppRoleRepository;
import com.example.employeemanagement.repository.AppUserRepository;
import com.example.employeemanagement.specification.EmployeeSpecification;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final RoleRepository roleRepository;

    private final AppUserRepository userRepository;
    private final AppRoleRepository appRoleRepository;
    private final PasswordEncoder passwordEncoder;

    // ================= CREATE =================
    public EmployeeResponseDTO createEmployee(EmployeeRequestDTO request) {

        if (employeeRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException("Employee email already exists");
        }

        if (employeeRepository.existsByEmployeeCode(request.getEmployeeCode())) {
            throw new ConflictException("Employee code already exists");
        }

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found"));

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new ResourceNotFoundException("Role not found"));

        Employee employee = new Employee();
        employee.setEmployeeCode(request.getEmployeeCode());
        employee.setName(request.getName());
        employee.setEmail(request.getEmail());
        employee.setDesignation(request.getDesignation());
        employee.setHireDate(request.getHireDate());
        employee.setSalary(request.getSalary());
        employee.setDepartment(department);
        employee.setRole(role);
        employee.setEmploymentStatus(EmploymentStatus.ACTIVE);

        // Create security user
        AppUser user = new AppUser();
        user.setUsername(request.getEmail());
        String temporaryPassword = "pass@123";
        user.setPassword(passwordEncoder.encode(temporaryPassword));
        user.setPasswordChangeRequired(true);

        AppRole appRole = appRoleRepository.findByName(role.getName())
                .orElseThrow(() -> new ResourceNotFoundException("AppRole not found"));

        user.setRoles(Set.of(appRole));
        AppUser savedUser = userRepository.save(user);

        employee.setUser(savedUser);

        Employee saved = employeeRepository.save(employee);

        return mapToResponseWithPassword(saved, temporaryPassword);
    }

    // ================= GET ALL =================
    public PageResponseDTO<EmployeeResponseDTO> getAllEmployees(
            String name,
            Long departmentId,
            Long roleId,
            Double minSalary,
            Double maxSalary,
            EmploymentStatus employmentStatus,
            Long reportingManagerId,
            Pageable pageable
    ) {

        Page<Employee> page = employeeRepository.findAll(
                EmployeeSpecification.filterBy(
                        name,
                        departmentId,
                        roleId,
                        minSalary,
                        maxSalary,
                        employmentStatus,
                        reportingManagerId
                ),
                pageable
        );

        List<EmployeeResponseDTO> dtoList = page.getContent()
                .stream()
                .map(this::mapToResponse)
                .toList();

        return PageResponseDTO.<EmployeeResponseDTO>builder()
                .data(dtoList)
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    // ================= GET BY ID =================
    public EmployeeResponseDTO getEmployeeById(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        return mapToResponse(employee);
    }

    // ================= UPDATE =================
    public EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO request) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        employee.setName(request.getName());
        employee.setDesignation(request.getDesignation());
        employee.setSalary(request.getSalary());

        Employee updated = employeeRepository.save(employee);

        return mapToResponse(updated);
    }

    // ================= DELETE (SOFT TERMINATE) =================
    public void deleteEmployee(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        employee.setEmploymentStatus(EmploymentStatus.TERMINATED);
        employeeRepository.save(employee);
    }

    // ================= GET MY TEAM =================
    public TeamResponseDTO getMyTeam() {

        Employee currentManager = getCurrentEmployee();

        List<Employee> teamMembers = employeeRepository
                .findByReportingManagerIdAndEmploymentStatusNot(
                        currentManager.getId(),
                        EmploymentStatus.TERMINATED
                );

        List<EmployeeResponseDTO> teamMembersDTO = teamMembers.stream()
                .map(this::mapToResponse)
                .toList();

        return TeamResponseDTO.builder()
                .managerId(currentManager.getId())
                .managerName(currentManager.getName())
                .managerDesignation(currentManager.getDesignation())
                .teamMembers(teamMembersDTO)
                .build();
    }

    // ================= GET CURRENT USER =================
    private Employee getCurrentEmployee() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        AppUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return employeeRepository.findByUserIdAndEmploymentStatusNot(
                user.getId(),
                EmploymentStatus.TERMINATED
        ).orElseThrow(() ->
                new ResourceNotFoundException("Employee not linked to user"));
    }

    // ================= MAPPER =================
    private EmployeeResponseDTO mapToResponse(Employee employee) {

        return EmployeeResponseDTO.builder()
                .id(employee.getId())
                .employeeCode(employee.getEmployeeCode())
                .name(employee.getName())
                .email(employee.getEmail())
                .designation(employee.getDesignation())
                .hireDate(employee.getHireDate())
                .salary(employee.getSalary())
                .employmentStatus(employee.getEmploymentStatus().name()) // ✅ converted to String
                .departmentName(employee.getDepartment().getName())
                .roleName(employee.getRole().getName())
                .build();
    }

    // ================= MAPPER WITH PASSWORD =================
    private EmployeeResponseDTO mapToResponseWithPassword(Employee employee, String temporaryPassword) {

        return EmployeeResponseDTO.builder()
                .id(employee.getId())
                .employeeCode(employee.getEmployeeCode())
                .name(employee.getName())
                .email(employee.getEmail())
                .designation(employee.getDesignation())
                .hireDate(employee.getHireDate())
                .salary(employee.getSalary())
                .employmentStatus(employee.getEmploymentStatus().name())
                .departmentName(employee.getDepartment().getName())
                .roleName(employee.getRole().getName())
                .temporaryPassword(temporaryPassword)
                .build();
    }
}