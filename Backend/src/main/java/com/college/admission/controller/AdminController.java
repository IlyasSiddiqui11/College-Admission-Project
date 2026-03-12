package com.college.admission.controller;

import com.college.admission.dto.ApplicationDTO;
import com.college.admission.dto.JwtResponse;
import com.college.admission.dto.LoginDTO;
import com.college.admission.entity.Admin;
import com.college.admission.security.JwtUtils;
import com.college.admission.service.AdminService;
import com.college.admission.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private ApplicationService applicationService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateAdmin(@RequestBody LoginDTO loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtils.generateJwtToken(authentication);

            Optional<Admin> adminOpt = adminService.getAdminByEmail(loginRequest.getEmail());
            Admin admin = adminOpt.get();
            admin.setPassword(null); // Clear password for response

            return ResponseEntity.ok(new JwtResponse(jwt, admin, "ROLE_ADMIN"));
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Invalid admin credentials");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }

    @GetMapping("/applications")
    public ResponseEntity<List<ApplicationDTO>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    @PutMapping("/applications/{appId}")
    public ResponseEntity<ApplicationDTO> updateApplicationStatus(@PathVariable Integer appId, @RequestBody Map<String, String> statusRequest) {
        String status = statusRequest.get("status");
        ApplicationDTO updated = applicationService.updateApplicationStatus(appId, status);
        return ResponseEntity.ok(updated);
    }
}
