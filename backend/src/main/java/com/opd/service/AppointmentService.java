package com.opd.service;

import com.opd.dto.BookingRequest;
import com.opd.model.*;
import com.opd.repository.*;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentService(AppointmentRepository appointmentRepository,
                              PatientRepository patientRepository,
                              DoctorRepository doctorRepository) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    public Appointment book(BookingRequest req) {
        Patient patient = patientRepository.findById(req.getPatientId())
                .orElseThrow(() -> new NoSuchElementException("Patient not found"));
        Doctor doctor = doctorRepository.findById(req.getDoctorId())
                .orElseThrow(() -> new NoSuchElementException("Doctor not found"));

        Appointment appt = new Appointment();
        appt.setPatient(patient);
        appt.setDoctor(doctor);
        appt.setAppointmentTime(req.getAppointmentTime());
        appt.setStatus(AppointmentStatus.BOOKED);
        return appointmentRepository.save(appt);
    }

    public List<Appointment> today() {
        LocalDate today = LocalDate.now();
        return appointmentRepository.findByAppointmentTimeBetweenOrderByAppointmentTime(
                today.atStartOfDay(), today.plusDays(1).atStartOfDay());
    }

    public Appointment get(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Appointment not found"));
    }
}
