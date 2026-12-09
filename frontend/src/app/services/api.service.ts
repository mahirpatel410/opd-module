import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Patient { id?: number; name: string; gender: string; age: number | null; phone: string; }
export interface Doctor { id: number; name: string; specialization: string; }
export interface Appointment {
  id: number; patient: Patient; doctor: Doctor;
  appointmentTime: string; status: 'BOOKED' | 'COMPLETED';
}
export interface Consultation {
  id: number; appointment: Appointment;
  bloodPressure: string; temperature: number | null; notes: string;
  completed: boolean; completedAt: string;
}
export interface ConsultationForm { bloodPressure: string; temperature: number | null; notes: string; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Patients
  getPatients(q = ''): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.base}/patients`, { params: q ? { q } : {} });
  }
  addPatient(p: Patient): Observable<Patient> {
    return this.http.post<Patient>(`${this.base}/patients`, p);
  }

  // Doctors
  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.base}/doctors`);
  }

  // Appointments
  bookAppointment(body: { patientId: number; doctorId: number; appointmentTime: string }): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.base}/appointments`, body);
  }
  getTodayAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.base}/appointments/today`);
  }
  getAppointment(id: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.base}/appointments/${id}`);
  }

  // Consultations
  completeConsultation(appointmentId: number, form: ConsultationForm): Observable<Consultation> {
    return this.http.post<Consultation>(`${this.base}/consultations/appointment/${appointmentId}/complete`, form);
  }
  getConsultationByAppointment(appointmentId: number): Observable<Consultation> {
    return this.http.get<Consultation>(`${this.base}/consultations/appointment/${appointmentId}`);
  }
  getPatientHistory(patientId: number): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.base}/consultations/patient/${patientId}`);
  }
}
