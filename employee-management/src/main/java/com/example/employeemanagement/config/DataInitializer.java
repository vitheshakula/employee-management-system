package com.example.employeemanagement.config;

import com.example.employeemanagement.entity.AppRole;
import com.example.employeemanagement.entity.AppUser;
import com.example.employeemanagement.repository.AppRoleRepository;
import com.example.employeemanagement.repository.AppUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Set;

@Configuration
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final AppRoleRepository roleRepository;
    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        // ================= CREATE ENTERPRISE ROLES =================

        List<String> roles = List.of(
                "ROLE_EMPLOYEE",
                "ROLE_TEAM_LEAD",
                "ROLE_MANAGER",
                "ROLE_HR",
                "ROLE_HR_MANAGER",
                "ROLE_ADMIN"
        );

        for (String roleName : roles) {
            roleRepository.findByName(roleName)
                    .orElseGet(() -> {
                        AppRole role = new AppRole();
                        role.setName(roleName);
                        return roleRepository.save(role);
                    });
        }


        // ================= CREATE DEFAULT ADMIN =================

        if (!userRepository.existsByUsername("admin")) {

            AppRole adminRole = roleRepository.findByName("ROLE_ADMIN")
                    .orElseThrow(() -> new RuntimeException("ROLE_ADMIN not found"));

            AppUser admin = new AppUser();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRoles(Set.of(adminRole));

            userRepository.save(admin);
        }
    }
}
