package com.example.employeemanagement.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TeamResponseDTO {

    private Long managerId;
    private String managerName;
    private String managerDesignation;

    private List<EmployeeResponseDTO> teamMembers;
}