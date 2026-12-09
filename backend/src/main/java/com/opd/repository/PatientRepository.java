package com.opd.repository;

import com.opd.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    List<Patient> findByNameContainingIgnoreCaseOrPhoneContaining(String name, String phone);
    boolean existsByPhone(String phone);
}
