package com.example.employeemanagement.dto;

import com.example.employeemanagement.entity.LeaveStatus;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveResponseDTO {

    private Long id;

    private String employeeName;

    private LocalDate startDate;
    private LocalDate endDate;

    private String reason;

    private LeaveStatus status;

    private String approvedByName;

    private LocalDate approvedAt;
}
