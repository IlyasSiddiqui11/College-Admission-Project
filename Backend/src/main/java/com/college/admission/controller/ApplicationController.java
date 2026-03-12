package com.college.admission.controller;

import com.college.admission.dto.ApplicationDTO;
import com.college.admission.service.ApplicationService;
import com.college.admission.service.FileUploadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @Autowired
    private FileUploadService fileUploadService;

    @PostMapping("/apply")
    public ResponseEntity<?> submitApplication(@RequestBody Map<String, Object> request) {
        try {
            Integer enrollmentNo = (Integer) request.get("enrollmentNo");
            String appliedYear = (String) request.get("appliedYear");
            String documentPath = (String) request.get("documentPath");
            
            ApplicationDTO dto = applicationService.apply(enrollmentNo, appliedYear, documentPath);
            return new ResponseEntity<>(dto, HttpStatus.CREATED);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(@RequestParam("file") MultipartFile file) {
        try {
            String filePath = fileUploadService.storeFile(file);
            Map<String, String> response = new HashMap<>();
            response.put("filePath", filePath);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "File upload failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @GetMapping("/student/{enrollmentNo}")
    public ResponseEntity<List<ApplicationDTO>> getStudentApplications(@PathVariable Integer enrollmentNo) {
        return ResponseEntity.ok(applicationService.getStudentApplications(enrollmentNo));
    }
}
