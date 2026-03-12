package com.college.admission.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ApplicationDTO {
    private Integer applicationId;
    private Integer enrollmentNo;
    private String name; // useful for admin view
    private String appliedYear;
    private String status;
    private LocalDateTime appliedAt;
    private LocalDateTime reviewedAt;
    private String documentPath;
}
