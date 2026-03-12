package com.college.admission.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class StudentDetailsDTO {
    private String phone;
    private LocalDate dob;
    private String gender;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String parentName;
    private String parentContact;
}
