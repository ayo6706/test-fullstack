# Team Achieve - Loan Management System

A full-stack application for managing staff loans with JWT authentication, role-based access control (RBAC), and a design-accurate frontend.

## Project Structure
- `/backend`: NestJS RESTful API
- `/frontend`: Vue.js 3 + Vite Application

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Backend Setup
1. `cd backend`
2. `npm install`
3. `npm run start:dev`
   - Access at: `http://localhost:3000`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`
   - Access at: `http://localhost:5173`

---

## Features

### Backend (NestJS)
- **JWT Authentication**: Secure login/logout system using `staffs.json`.
- **Role-Based Access Control**:
  - `staff`: Can view loans; `totalLoan` field is hidden for privacy.
  - `admin` / `superAdmin`: Full visibility of all loan details.
  - `superAdmin`: Exclusively permitted to delete loan records.
- **RESTful Endpoints**:
  - `POST /login`: Generate JWT token.
  - `POST /logout`: Terminate session.
  - `GET /loans`: All loans (role-filtered).
  - `GET /loans?status=pending|active`: Status filtering.
  - `GET /loans/:userEmail/get`: Fetch specific user's loans.
  - `GET /loans/expired`: Fetch past-due loans.
  - `DELETE /loan/:loanId/delete`: Restricted record removal.

### Frontend (Vue.js)
- **Design-Accurate Login**: Precisely follows Figma specifications (colors, typography, layout).
- **Responsive Design**: Lavender hero panel on desktop; centered top-logo on mobile.
- **Modern Tech**:
  - **Vue 3** (Script Setup)
  - **Vite** for fast builds
  - **Axios** for API communication
  - **Vue Router** for navigation
- **Refined UI**:
  - **Fonts**: Lora (headings), Noto Sans (labels), Inter (body).
  - **Colors**: Primary purple `#61227D`, Background `#F8EAFF`.
  - **UX**: Password visibility toggle, reactive validation, loading states.

---

## Testing the API (curl)

### 1. Login
```bash
curl -X POST http://localhost:3000/login \
-H "Content-Type: application/json" \
-d "{\"email\":\"edwinjohn@example.com\",\"password\":\"12345Pass\"}"
```
*(Copy the `accessToken` from the response)*

### 2. Fetch Loans (Bearer Token required)
```bash
curl -X GET http://localhost:3000/loans \
-H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Filter Loans by Status
```bash
curl -X GET "http://localhost:3000/loans?status=pending" \
-H "Authorization: Bearer YOUR_TOKEN"
```

### 4. Delete a Loan (Super Admin only)
```bash
curl -X DELETE http://localhost:3000/loan/900199/delete \
-H "Authorization: Bearer YOUR_TOKEN"
```


## Technical Stack
- **Backend**: NestJS, Passport-JWT, Class-Validator, Morgan, Throttler.
- **Frontend**: Vue.js 3, Vite, Axios, Vue Router, Vanilla CSS.
- **Storage**: JSON-based data persistence (`staffs.json`, `loans.json`).
