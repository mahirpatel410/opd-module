import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService, Appointment, Consultation, ConsultationForm } from '../services/api.service';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  template: `
    <a routerLink="/appointments" class="muted">&larr; Back to appointments</a>

    @if (appointment) {
      <div class="card" style="margin-top: 12px">
        <h2>Consultation</h2>
        <p>
          <b>{{ appointment.patient.name }}</b> ({{ appointment.patient.gender }}, {{ appointment.patient.age }} yrs)
          &middot; {{ appointment.doctor.name }}
          &middot; {{ appointment.appointmentTime | date:'dd MMM yyyy, hh:mm a' }}
          &middot; <span class="badge" [class]="'badge ' + appointment.status">{{ appointment.status }}</span>
        </p>
        @if (error) { <div class="error">{{ error }}</div> }

        @if (appointment.status === 'COMPLETED' && saved) {
          <div class="success">Consultation completed on {{ saved.completedAt | date:'dd MMM yyyy, hh:mm a' }}.</div>
          <p><b>Blood pressure:</b> {{ saved.bloodPressure || '-' }}</p>
          <p><b>Temperature:</b> {{ saved.temperature ?? '-' }}</p>
          <p><b>Notes:</b> {{ saved.notes }}</p>
        } @else {
          <div class="row">
            <div class="field"><label>Blood pressure (e.g. 120/80)</label>
              <input [(ngModel)]="form.bloodPressure"></div>
            <div class="field"><label>Temperature (&deg;F)</label>
              <input type="number" step="0.1" [(ngModel)]="form.temperature"></div>
          </div>
          <div class="field" style="margin: 14px 0">
            <label>Notes</label>
            <textarea rows="5" [(ngModel)]="form.notes" placeholder="Short consultation notes"></textarea>
          </div>
          <button (click)="complete()">Save &amp; Mark Complete</button>
        }
      </div>
    }
  `
})
export class ConsultationComponent implements OnInit {
  appointment: Appointment | null = null;
  saved: Consultation | null = null;
  form: ConsultationForm = { bloodPressure: '', temperature: null, notes: '' };
  error = '';
  private id = 0;

  constructor(private route: ActivatedRoute, private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getAppointment(this.id).subscribe({
      next: a => {
        this.appointment = a;
        if (a.status === 'COMPLETED') {
          this.api.getConsultationByAppointment(this.id).subscribe(c => this.saved = c);
        }
      },
      error: () => this.router.navigate(['/appointments'])
    });
  }

  complete() {
    this.error = '';
    this.api.completeConsultation(this.id, this.form).subscribe({
      next: c => {
        this.saved = c;
        this.appointment = { ...this.appointment!, status: 'COMPLETED' };
      },
      error: e => this.error = e.error?.message || 'Could not save consultation.'
    });
  }
}
