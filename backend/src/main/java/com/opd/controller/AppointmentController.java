package com.opd.controller;

import com.opd.dto.BookingRequest;
import com.opd.model.Appointment;
import com.opd.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Appointment book(@Valid @RequestBody BookingRequest request) {
        return appointmentService.book(request);
    }

    @GetMapping("/today")
    public List<Appointment> today() {
        return appointmentService.today();
    }

    @GetMapping("/{id}")
    public Appointment get(@PathVariable Long id) {
        return appointmentService.get(id);
    }
}
