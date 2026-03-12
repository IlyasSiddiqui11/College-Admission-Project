package com.college.admission.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Table(name = "students_details")
@Data
public class StudentDetails {

    @Id
    @Column(name = "enrollment_no")
    private Integer enrollmentNo;

    @OneToOne
    @MapsId
    @JoinColumn(name = "enrollment_no")
    private Student student;

    @Column(length = 15)
    private String phone;

    private LocalDate dob;
    
    @Column(length = 10)
    private String gender; // Male, Female, Other
    
    @Column(length = 255)
    private String address;
    
    @Column(length = 50)
    private String city;
    
    @Column(length = 50)
    private String state;
    
    @Column(length = 10)
    private String pincode;
    
    @Column(name = "parent_name", length = 100)
    private String parentName;
    
    @Column(name = "parent_contact", length = 15)
    private String parentContact;
}
