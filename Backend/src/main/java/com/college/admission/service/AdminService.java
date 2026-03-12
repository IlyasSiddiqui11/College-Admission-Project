package com.college.admission.service;

import com.college.admission.entity.Admin;
import com.college.admission.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private PasswordEncoder encoder;

    public Optional<Admin> getAdminByEmail(String email) {
        return adminRepository.findByEmail(email);
    }
    
    public void seedInitialAdmin() {
        if (adminRepository.findByEmail("admin@college.edu").isEmpty()) {
            Admin admin = new Admin();
            admin.setName("System Admin");
            admin.setEmail("admin@college.edu");
            admin.setPassword(encoder.encode("admin123")); // Default password
            admin.setRole("ROLE_ADMIN");
            adminRepository.save(admin);
            System.out.println("Default admin created: admin@college.edu / admin123");
        }
    }
}
