package com.college.admission.repository;

import com.college.admission.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    Optional<Student> findByEmail(String email);
    Boolean existsByEmail(String email);
    Boolean existsByEnrollmentNo(Integer enrollmentNo);
}
