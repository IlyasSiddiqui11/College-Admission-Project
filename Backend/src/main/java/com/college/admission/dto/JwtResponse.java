package com.college.admission.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private Object user; // either StudentDTO or Admin
    private String role;
}
