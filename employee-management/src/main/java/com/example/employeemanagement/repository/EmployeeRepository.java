package com.example.employeemanagement.repository;

import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.entity.EmploymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository
        extends JpaRepository<Employee, Long>,
        JpaSpecificationExecutor<Employee> {

    // ================= BASIC CHECKS =================

    boolean existsByEmail(String email);

    boolean existsByEmployeeCode(String employeeCode);

    // ================= SOFT DELETE SAFE QUERIES =================

    List<Employee> findByEmploymentStatusNot(EmploymentStatus status);

    Optional<Employee> findByIdAndEmploymentStatusNot(Long id, EmploymentStatus status);

    // ================= HIERARCHY =================

    List<Employee> findByReportingManagerIdAndEmploymentStatusNot(
            Long managerId,
            EmploymentStatus status
    );

    List<Employee> findByDepartmentIdAndEmploymentStatusNot(
            Long departmentId,
            EmploymentStatus status
    );

    // ================= USER LINK =================

    Optional<Employee> findByUserIdAndEmploymentStatusNot(
            Long userId,
            EmploymentStatus status
    );

    // ================= COUNT METHODS =================

    long countByEmploymentStatusNot(EmploymentStatus status);

    long countByReportingManagerIdAndEmploymentStatusNot(
            Long managerId,
            EmploymentStatus status
    );
}