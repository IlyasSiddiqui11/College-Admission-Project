package com.college.admission.controller;

import com.college.admission.dto.JwtResponse;
import com.college.admission.dto.LoginDTO;
import com.college.admission.dto.StudentDTO;
import com.college.admission.dto.StudentDetailsDTO;
import com.college.admission.entity.Student;
import com.college.admission.entity.StudentDetails;
import com.college.admission.security.JwtUtils;
import com.college.admission.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(@RequestBody StudentDTO studentRequest) {
        try {
            StudentDTO registeredStudent = studentService.registerStudent(studentRequest);
            return new ResponseEntity<>(registeredStudent, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateStudent(@RequestBody LoginDTO loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtils.generateJwtToken(authentication);

            Optional<Student> studentOpt = studentService.getStudentByEmail(loginRequest.getEmail());
            Student student = studentOpt.orElse(null);
            if (student != null) student.setPassword(null);

            return ResponseEntity.ok(new JwtResponse(jwt, student, "ROLE_USER"));
            
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Invalid credentials");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentProfile(@PathVariable Integer id) {
        Optional<Student> studentOpt = studentService.getStudentByEnrollmentNo(id);
        if (studentOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Student not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
        
        Student student = studentOpt.get();
        Optional<StudentDetails> detailsOpt = studentService.getStudentDetails(id);
        
        Map<String, Object> response = new HashMap<>();
        response.put("enrollmentNo", student.getEnrollmentNo());
        response.put("name", student.getName());
        response.put("email", student.getEmail());
        response.put("year", student.getYear());
        response.put("branch", student.getBranch());
        
        if (detailsOpt.isPresent()) {
            StudentDetails d = detailsOpt.get();
            response.put("phone", d.getPhone());
            response.put("dob", d.getDob());
            response.put("gender", d.getGender());
            response.put("address", d.getAddress());
            response.put("city", d.getCity());
            response.put("state", d.getState());
            response.put("pincode", d.getPincode());
            response.put("parentName", d.getParentName());
            response.put("parentContact", d.getParentContact());
        }

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/details")
    public ResponseEntity<?> updateStudentDetails(@PathVariable Integer id, @RequestBody StudentDetailsDTO detailsDTO) {
        try {
            StudentDetailsDTO updatedDetails = studentService.saveOrUpdateStudentDetails(id, detailsDTO);
            return ResponseEntity.ok(updatedDetails);
        } catch (RuntimeException e) {
             Map<String, String> response = new HashMap<>();
             response.put("message", e.getMessage());
             return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }
}
