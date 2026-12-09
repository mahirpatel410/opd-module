import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService, Appointment, Doctor, Patient } from '../services/api.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  template: `
    <div class="card">
      <h2>Book Appointment</h2>
      @if (error) { <div class="error">{{ error }}</div> }
      @if (success) { <div class="success">{{ success }}</div> }
      <div class="row">
        <div class="field"><label>Patient</label>
          <select [(ngModel)]="patientId">
            <option [ngValue]="null">-- select --</option>
            @for (p of patients; track p.id) { <option [ngValue]="p.id">{{ p.name }} ({{ p.phone }})</option> }
          </select>
        </div>
        <div class="field"><label>Doctor</label>
          <select [(ngModel)]="doctorId">
            <option [ngValue]="null">-- select --</option>
            @for (d of doctors; track d.id) { <option [ngValue]="d.id">{{ d.name }} - {{ d.specialization }}</option> }
          </select>
        </div>
        <div class="field"><label>Date & time</label>
          <input type="datetime-local" [(ngModel)]="time">
        </div>
        <button (click)="book()">Book</button>
      </div>
    </div>

    <div class="card">
      <h2>Today's Appointments</h2>
      <table>
        <thead><tr><th>Time</th><th>Patient</th><th>Doctor</th><th>Status</th><th></th></tr></thead>
        <tbody>
          @for (a of appointments; track a.id) {
            <tr>
              <td>{{ a.appointmentTime | date:'hh:mm a' }}</td>
              <td>{{ a.patient.name }}</td>
              <td>{{ a.doctor.name }}</td>
              <td><span class="badge" [class]="'badge ' + a.status">{{ a.status }}</span></td>
              <td>
                <button class="small" [routerLink]="['/consultation', a.id]">
                  {{ a.status === 'BOOKED' ? 'Consult' : 'View' }}
                </button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="5" class="muted">No appointments today.</td></tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class AppointmentsComponent implements OnInit {
  patients: Patient[] = [];
  doctors: Doctor[] = [];
  appointments: Appointment[] = [];
  patientId: number | null = null;
  doctorId: number | null = null;
  time = this.defaultTime();
  error = '';
  success = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getPatients().subscribe(p => this.patients = p);
    this.api.getDoctors().subscribe(d => this.doctors = d);
    this.loadToday();
  }

  // today, next full hour, in the format <input type="datetime-local"> expects
  defaultTime(): string {
    const d = new Date();
    d.setMinutes(0, 0, 0);
    d.setHours(d.getHours() + 1);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  loadToday() {
    this.api.getTodayAppointments().subscribe({
      next: a => this.appointments = a,
      error: () => this.error = 'Cannot reach the backend. Is Spring Boot running on port 8080?'
    });
  }

  book() {
    this.error = ''; this.success = '';
    if (this.patientId == null || this.doctorId == null || !this.time) {
      this.error = 'Please select patient, doctor and date/time.';
      return;
    }
    this.api.bookAppointment({
      patientId: this.patientId, doctorId: this.doctorId, appointmentTime: this.time
    }).subscribe({
      next: () => { this.success = 'Appointment booked.'; this.loadToday(); },
      error: e => this.error = e.error?.message || 'Could not book appointment.'
    });
  }
}
