package com.college.admission.repository;

import com.college.admission.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Integer> {
    List<Application> findByStudent_EnrollmentNo(Integer enrollmentNo);
}
