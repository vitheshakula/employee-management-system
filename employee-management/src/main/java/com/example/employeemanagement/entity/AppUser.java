package com.example.employeemanagement.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

@Entity
@Table(name = "app_users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ===============================
    // USERNAME
    // ===============================
    @Column(unique = true, nullable = false, length = 100)
    private String username;

    // ===============================
    // PASSWORD (BCrypt safe length)
    // ===============================
    @Column(nullable = false, length = 100)
    private String password;

    // ===============================
    // PASSWORD RESET REQUIRED FLAG
    // ===============================
    @Column(nullable = false)
    private Boolean passwordChangeRequired = true;

    // ===============================
    // ROLES (RBAC)
    // ===============================
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<AppRole> roles;
}
