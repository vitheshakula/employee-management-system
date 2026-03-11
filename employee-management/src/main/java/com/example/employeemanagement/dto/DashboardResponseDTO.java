package com.example.employeemanagement.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponseDTO {

    private long totalEmployees;
    private long totalDepartments;
    private long myTeamCount;
    private long myPendingLeaves;
    private long totalPendingLeaves;
}
