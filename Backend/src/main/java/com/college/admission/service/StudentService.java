package com.college.admission.service;

import com.college.admission.dto.StudentDTO;
import com.college.admission.dto.StudentDetailsDTO;
import com.college.admission.entity.Student;
import com.college.admission.entity.StudentDetails;
import com.college.admission.repository.StudentDetailsRepository;
import com.college.admission.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private StudentDetailsRepository studentDetailsRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Transactional
    public StudentDTO registerStudent(StudentDTO request) {
        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Error: Email is already in use!");
        }
        if (studentRepository.existsByEnrollmentNo(request.getEnrollmentNo())) {
            throw new RuntimeException("Error: Enrollment Number is already in use!");
        }

        Student student = new Student();
        student.setEnrollmentNo(request.getEnrollmentNo());
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setPassword(encoder.encode(request.getPassword()));
        student.setYear(request.getYear());
        student.setBranch(request.getBranch());

        Student savedStudent = studentRepository.save(student);

        StudentDTO response = new StudentDTO();
        response.setEnrollmentNo(savedStudent.getEnrollmentNo());
        response.setName(savedStudent.getName());
        response.setEmail(savedStudent.getEmail());
        response.setYear(savedStudent.getYear());
        response.setBranch(savedStudent.getBranch());
        response.setCreatedAt(savedStudent.getCreatedAt());
        response.setUpdatedAt(savedStudent.getUpdatedAt());

        return response;
    }

    public Optional<Student> getStudentByEnrollmentNo(Integer id) {
        if (id == null) return Optional.empty();
        return studentRepository.findById(id);
    }

    public Optional<Student> getStudentByEmail(String email) {
        return studentRepository.findByEmail(email);
    }
    
    public Optional<StudentDetails> getStudentDetails(Integer id) {
        return studentDetailsRepository.findById(id);
    }

    @Transactional
    public StudentDetailsDTO saveOrUpdateStudentDetails(Integer enrollmentNo, StudentDetailsDTO dto) {
        Student student = studentRepository.findById(enrollmentNo)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        StudentDetails details = studentDetailsRepository.findById(enrollmentNo)
                .orElse(new StudentDetails());
        
        details.setStudent(student);
        details.setPhone(dto.getPhone());
        details.setDob(dto.getDob());
        details.setGender(dto.getGender());
        details.setAddress(dto.getAddress());
        details.setCity(dto.getCity());
        details.setState(dto.getState());
        details.setPincode(dto.getPincode());
        details.setParentName(dto.getParentName());
        details.setParentContact(dto.getParentContact());

        studentDetailsRepository.save(details);
        return dto;
    }
}
