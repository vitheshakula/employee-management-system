package com.example.employeemanagement.repository;

import com.example.employeemanagement.entity.RefreshToken;
import com.example.employeemanagement.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RefreshTokenRepository
        extends JpaRepository<RefreshToken, Long> {

    Optional<RefreshToken> findByToken(String token);

    void deleteByUser(AppUser user);

    void deleteByUser_Id(Long userId); // 🔥 useful for cleanup
}
