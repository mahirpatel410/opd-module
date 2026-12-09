import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="nav">
      <span class="brand">OPD Module</span>
      <a routerLink="/patients" routerLinkActive="active">Patients</a>
      <a routerLink="/appointments" routerLinkActive="active">Appointments</a>
    </nav>
    <div class="container"><router-outlet /></div>
  `,
  styles: [`
    .nav { background: #1e3a8a; padding: 12px 24px; display: flex; gap: 22px; align-items: center; }
    .brand { color: #fff; font-weight: 700; font-size: 18px; margin-right: 20px; }
    a { color: #bfdbfe; text-decoration: none; padding-bottom: 3px; }
    a.active { color: #fff; border-bottom: 2px solid #fff; }
  `]
})
export class AppComponent {}
