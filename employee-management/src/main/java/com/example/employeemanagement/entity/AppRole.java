package com.example.employeemanagement.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

@Entity
@Table(name = "app_roles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AppRole {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ===============================
    // ROLE NAME (ROLE_EMPLOYEE, ROLE_ADMIN, etc.)
    // ===============================
    @Column(unique = true, nullable = false, length = 50)
    private String name;

    // ===============================
    // USERS MAPPING (Inverse side)
    // ===============================
    @ManyToMany(mappedBy = "roles", fetch = FetchType.LAZY)
    private Set<AppUser> users;
}
