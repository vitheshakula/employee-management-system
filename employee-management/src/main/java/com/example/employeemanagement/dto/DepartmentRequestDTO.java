package com.example.employeemanagement.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DepartmentRequestDTO {

    private String name;
    private Double budget;
    private String location;
    private Long departmentHeadId; // Only ID, not full employee
}
