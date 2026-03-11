package com.example.employeemanagement.repository;

import com.example.employeemanagement.entity.LeaveRequest;
import com.example.employeemanagement.entity.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {

    // Employee → own leaves
    List<LeaveRequest> findByEmployeeId(Long employeeId);

    // Manager → team leaves
    List<LeaveRequest> findByEmployeeReportingManagerId(Long managerId);

    // Filter by status
    List<LeaveRequest> findByStatus(LeaveStatus status);

    // Manager + status
    List<LeaveRequest> findByEmployeeReportingManagerIdAndStatus(
            Long managerId,
            LeaveStatus status
    );

    // Employee + status
    List<LeaveRequest> findByEmployeeIdAndStatus(
            Long employeeId,
            LeaveStatus status
    );

    // ✅ COUNT METHODS FOR PERFORMANCE
    long countByStatus(LeaveStatus status);

    long countByEmployeeReportingManagerIdAndStatus(Long managerId, LeaveStatus status);

    long countByEmployeeIdAndStatus(Long employeeId, LeaveStatus status);
}
