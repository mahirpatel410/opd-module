package com.opd.dto;

import jakarta.validation.constraints.NotBlank;

public class ConsultationRequest {

    private String bloodPressure;
    private Double temperature;

    @NotBlank(message = "Notes are required")
    private String notes;

    public String getBloodPressure() { return bloodPressure; }
    public void setBloodPressure(String bloodPressure) { this.bloodPressure = bloodPressure; }
    public Double getTemperature() { return temperature; }
    public void setTemperature(Double temperature) { this.temperature = temperature; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
