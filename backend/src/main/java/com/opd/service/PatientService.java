package com.opd.service;

import com.opd.model.Patient;
import com.opd.repository.PatientRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public Patient register(Patient patient) {
        if (patientRepository.existsByPhone(patient.getPhone())) {
            throw new IllegalArgumentException("A patient with this phone number already exists");
        }
        patient.setId(null); // always create a new row
        return patientRepository.save(patient);
    }

    /** No query -> all patients. With query -> match on name OR phone. */
    public List<Patient> list(String q) {
        if (q == null || q.isBlank()) {
            return patientRepository.findAll();
        }
        String term = q.trim();
        return patientRepository.findByNameContainingIgnoreCaseOrPhoneContaining(term, term);
    }
}
