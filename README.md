# OPD Mini-Module (Spring Boot + JPA + Angular + MySQL)

Patient Registration, Appointment Booking, Doctor Consultation Summary.

```
opd-module/
├── backend/    Spring Boot 3 (Java 17), JPA, MySQL, REST APIs  -> http://localhost:8080
└── frontend/   Angular 17 (standalone components)              -> http://localhost:4200
```

## Prerequisites
- JDK 17+  (check: `java -version`)
- Node.js 18.13+ or 20+  (check: `node -v`)
- MySQL 8 running on localhost:3306
- VS Code extensions (VS Code will suggest them): Extension Pack for Java, Spring Boot Extension Pack, Angular Language Service

## 1. Database
Nothing to create manually: the `opd_db` database and all tables are created on first start.
Just make sure MySQL is running and set your credentials in
`backend/src/main/resources/application.properties` (default user `root`, password `root`).

## 2. Run backend (VS Code)
1. File > Open Folder > `opd-module`
2. Open `backend/src/main/java/com/opd/OpdApplication.java`
3. Click **Run** above `main` (or use the Spring Boot Dashboard).
   Or in a terminal (needs Maven): `cd backend && mvn spring-boot:run`

3 doctors are seeded automatically on first start.

## 3. Run frontend
```
cd frontend
npm install
npm start
```
Open http://localhost:4200

## REST APIs
| Method | URL | Purpose |
|---|---|---|
| POST | /api/patients | Register patient |
| GET | /api/patients?q=text | List / search by name or phone |
| GET | /api/doctors | List doctors |
| POST | /api/appointments | Book appointment `{patientId, doctorId, appointmentTime}` |
| GET | /api/appointments/today | Today's appointments |
| GET | /api/appointments/{id} | One appointment |
| POST | /api/consultations/appointment/{id}/complete | Save vitals + notes, mark complete |
| GET | /api/consultations/appointment/{id} | Consultation of an appointment |
| GET | /api/consultations/patient/{patientId} | Completed consultations of a patient |

## Code flow (for the review)
`Angular component -> ApiService (HttpClient) -> Controller -> Service -> Repository (Spring Data JPA) -> MySQL`

- **Patient**: `PatientsComponent` -> `POST /api/patients` -> `PatientController` (validates with `@Valid`) -> `PatientService` (rejects duplicate phone) -> `PatientRepository.save`. Search uses `findByNameContainingIgnoreCaseOrPhoneContaining`.
- **Appointment**: `AppointmentService.book` loads Patient + Doctor, creates an `Appointment` with status `BOOKED`. "Today" is a query between 00:00 and 24:00 of the current date.
- **Consultation**: `ConsultationService.complete` (one `@Transactional` method) saves vitals (blood pressure, temperature) + notes, sets `Consultation.completed = true`, and flips `Appointment.status` to `COMPLETED`. A completed consultation cannot be completed twice.
- **Errors**: `GlobalExceptionHandler` converts validation / not-found errors into `{"message": "..."}` which the UI shows.
- **CORS**: `WebConfig` allows the Angular dev server on port 4200.

## Data model
Patient 1—N Appointment N—1 Doctor; Appointment 1—1 Consultation.

## Troubleshooting
- *Access denied for user* -> fix username/password in `application.properties`.
- *Cannot reach the backend* message in UI -> backend not running or not on port 8080.
- Port 8080 busy -> change `server.port` AND `base` in `frontend/src/app/services/api.service.ts`.
