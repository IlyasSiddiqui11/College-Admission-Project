package com.college.admission.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class StudentDTO {
    private Integer enrollmentNo;
    private String name;
    private String email;
    private String password; // Only used for registration requests
    private String year;
    private String branch;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
