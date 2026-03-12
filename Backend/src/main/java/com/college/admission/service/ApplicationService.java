package com.college.admission.service;

import com.college.admission.dto.ApplicationDTO;
import com.college.admission.entity.Application;
import com.college.admission.entity.Student;
import com.college.admission.repository.ApplicationRepository;
import com.college.admission.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private EmailService emailService;

    public ApplicationDTO apply(Integer enrollmentNo, String appliedYear, String documentPath) {
        Student student = studentRepository.findById(enrollmentNo)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Application app = new Application();
        app.setStudent(student);
        app.setAppliedYear(appliedYear);
        app.setStatus("PENDING");
        app.setDocumentPath(documentPath);

        Application savedApp = applicationRepository.save(app);

        // Send email to student
        emailService.sendSimpleMail(
            student.getEmail(),
            "Application Received",
            "Dear " + student.getName() + ",\nYour admission application for year " + appliedYear + " has been received successfully."
        );

        return convertToDTO(savedApp);
    }

    public List<ApplicationDTO> getStudentApplications(Integer enrollmentNo) {
        return applicationRepository.findByStudent_EnrollmentNo(enrollmentNo)
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public List<ApplicationDTO> getAllApplications() {
        return applicationRepository.findAll()
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public ApplicationDTO updateApplicationStatus(Integer appId, String status) {
        Application app = applicationRepository.findById(appId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        app.setStatus(status);
        app.setReviewedAt(LocalDateTime.now());
        Application updatedApp = applicationRepository.save(app);

        // Send email on status change
        Student student = app.getStudent();
        emailService.sendSimpleMail(
            student.getEmail(),
            "Application Status Update",
            "Dear " + student.getName() + ",\nYour application for year " + app.getAppliedYear() + " has been " + status + "."
        );

        return convertToDTO(updatedApp);
    }

    private ApplicationDTO convertToDTO(Application app) {
        ApplicationDTO dto = new ApplicationDTO();
        dto.setApplicationId(app.getApplicationId());
        dto.setEnrollmentNo(app.getStudent().getEnrollmentNo());
        dto.setName(app.getStudent().getName());
        dto.setAppliedYear(app.getAppliedYear());
        dto.setStatus(app.getStatus());
        dto.setAppliedAt(app.getAppliedAt());
        dto.setReviewedAt(app.getReviewedAt());
        dto.setDocumentPath(app.getDocumentPath());
        return dto;
    }
}
