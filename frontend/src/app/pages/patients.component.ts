import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Consultation, Patient } from '../services/api.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <div class="card">
      <h2>Register Patient</h2>
      @if (error) { <div class="error">{{ error }}</div> }
      @if (success) { <div class="success">{{ success }}</div> }
      <div class="row">
        <div class="field"><label>Name</label><input [(ngModel)]="form.name" placeholder="Full name"></div>
        <div class="field"><label>Gender</label>
          <select [(ngModel)]="form.gender">
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div class="field"><label>Age</label><input type="number" [(ngModel)]="form.age"></div>
        <div class="field"><label>Phone (10 digits)</label><input [(ngModel)]="form.phone" maxlength="10"></div>
        <button (click)="save()">Add Patient</button>
      </div>
    </div>

    <div class="card">
      <div class="row" style="justify-content: space-between">
        <h2 style="margin:0">Patients</h2>
        <div class="field" style="max-width: 280px">
          <input [(ngModel)]="search" (ngModelChange)="load()" placeholder="Search by name or phone">
        </div>
      </div>
      <table style="margin-top: 12px">
        <thead><tr><th>#</th><th>Name</th><th>Gender</th><th>Age</th><th>Phone</th><th></th></tr></thead>
        <tbody>
          @for (p of patients; track p.id) {
            <tr>
              <td>{{ p.id }}</td><td>{{ p.name }}</td><td>{{ p.gender }}</td>
              <td>{{ p.age }}</td><td>{{ p.phone }}</td>
              <td><button class="small secondary" (click)="showHistory(p)">History</button></td>
            </tr>
          } @empty {
            <tr><td colspan="6" class="muted">No patients found.</td></tr>
          }
        </tbody>
      </table>
    </div>

    @if (historyFor) {
      <div class="card">
        <h2>Completed consultations - {{ historyFor.name }}</h2>
        @for (c of history; track c.id) {
          <div style="border-bottom: 1px solid #e5e7eb; padding: 10px 0">
            <b>{{ c.completedAt | date:'dd MMM yyyy, hh:mm a' }}</b>
            with {{ c.appointment.doctor.name }}<br>
            <span class="muted">BP: {{ c.bloodPressure || '-' }} | Temp: {{ c.temperature ?? '-' }}</span><br>
            {{ c.notes }}
          </div>
        } @empty {
          <p class="muted">No completed consultations yet.</p>
        }
      </div>
    }
  `
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  search = '';
  form: Patient = this.blank();
  error = '';
  success = '';
  historyFor: Patient | null = null;
  history: Consultation[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  blank(): Patient { return { name: '', gender: 'Male', age: null, phone: '' }; }

  load() {
    this.api.getPatients(this.search.trim()).subscribe({
      next: list => this.patients = list,
      error: () => this.error = 'Cannot reach the backend. Is Spring Boot running on port 8080?'
    });
  }

  save() {
    this.error = ''; this.success = '';
    this.api.addPatient(this.form).subscribe({
      next: p => {
        this.success = `Patient "${p.name}" registered.`;
        this.form = this.blank();
        this.load();
      },
      error: e => this.error = e.error?.message || 'Could not save patient.'
    });
  }

  showHistory(p: Patient) {
    this.historyFor = p;
    this.api.getPatientHistory(p.id!).subscribe(h => this.history = h);
  }
}
