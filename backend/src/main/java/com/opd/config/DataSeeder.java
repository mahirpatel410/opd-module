package com.opd.config;

import com.opd.model.Doctor;
import com.opd.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.List;

/** Inserts a few doctors on first start so the booking screen has something to pick. */
@Component
public class DataSeeder implements CommandLineRunner {

    private final DoctorRepository doctorRepository;

    public DataSeeder(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    @Override
    public void run(String... args) {
        if (doctorRepository.count() == 0) {
            doctorRepository.saveAll(List.of(
                    new Doctor("Dr. Anjali Mehta", "General Physician"),
                    new Doctor("Dr. Rohan Shah", "Pediatrics"),
                    new Doctor("Dr. Kavita Desai", "Orthopedics")
            ));
        }
    }
}
