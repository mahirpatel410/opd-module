package com.opd.controller;

import com.opd.dto.ConsultationRequest;
import com.opd.model.Consultation;
import com.opd.service.ConsultationService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/consultations")
public class ConsultationController {

    private final ConsultationService consultationService;

    public ConsultationController(ConsultationService consultationService) {
        this.consultationService = consultationService;
    }

    // Save vitals + notes and mark the consultation complete
    @PostMapping("/appointment/{appointmentId}/complete")
    public Consultation complete(@PathVariable Long appointmentId,
                                 @Valid @RequestBody ConsultationRequest request) {
        return consultationService.complete(appointmentId, request);
    }

    @GetMapping("/appointment/{appointmentId}")
    public Consultation getByAppointment(@PathVariable Long appointmentId) {
        return consultationService.getByAppointment(appointmentId);
    }

    // Completed consultations of one patient
    @GetMapping("/patient/{patientId}")
    public List<Consultation> history(@PathVariable Long patientId) {
        return consultationService.completedForPatient(patientId);
    }
}
