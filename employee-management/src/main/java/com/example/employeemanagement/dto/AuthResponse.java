package com.example.employeemanagement.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {

    private String accessToken;
    private String refreshToken;

    // Optional: helpful for frontend clarity
    @Builder.Default
    private String tokenType = "Bearer";

    // Flag to indicate if user must change password on first login
    @Builder.Default
    private Boolean passwordChangeRequired = false;
}
