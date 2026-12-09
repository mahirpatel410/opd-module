package com.opd.service;

import com.opd.dto.ConsultationRequest;
import com.opd.model.*;
import com.opd.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentRepository appointmentRepository;

    public ConsultationService(ConsultationRepository consultationRepository,
                               AppointmentRepository appointmentRepository) {
        this.consultationRepository = consultationRepository;
        this.appointmentRepository = appointmentRepository;
    }

    /** Saves vitals + notes and marks the consultation (and appointment) as completed. */
    @Transactional
    public Consultation complete(Long appointmentId, ConsultationRequest req) {
        Appointment appt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new NoSuchElementException("Appointment not found"));

        if (appt.getStatus() == AppointmentStatus.COMPLETED) {
            throw new IllegalArgumentException("This consultation is already completed");
        }

        Consultation c = consultationRepository.findByAppointmentId(appointmentId)
                .orElseGet(Consultation::new);
        c.setAppointment(appt);
        c.setBloodPressure(req.getBloodPressure());
        c.setTemperature(req.getTemperature());
        c.setNotes(req.getNotes());
        c.setCompleted(true);
        c.setCompletedAt(LocalDateTime.now());

        appt.setStatus(AppointmentStatus.COMPLETED);
        appointmentRepository.save(appt);
        return consultationRepository.save(c);
    }

    public Consultation getByAppointment(Long appointmentId) {
        return consultationRepository.findByAppointmentId(appointmentId)
                .orElseThrow(() -> new NoSuchElementException("No consultation for this appointment yet"));
    }

    public List<Consultation> completedForPatient(Long patientId) {
        return consultationRepository.findByAppointmentPatientIdAndCompletedTrueOrderByCompletedAtDesc(patientId);
    }
}
