# InternTrack – Student Internship Application Management System

InternTrack is a full-stack **MERN** (MongoDB, Express.js, React + Vite, Node.js) web application that helps students record, track, search, filter, and manage their internship applications in one clean SaaS-style dashboard.

**Live Repository:** https://github.com/Mahek3115/InternTrack

---

## Problem Statement & User Workflows

Students applying to multiple internships often lose track of roles, deadlines, work modes, stipends, interview stages, and follow-up notes across scattered spreadsheets and emails. **InternTrack** centralizes every application in a single MongoDB-backed dashboard with clear status tracking.

**Core User Workflows:**
1. **Track Progress (Dashboard):** View total applications, counts by stage (`Applied`, `Interview Scheduled`, `Selected`, `Rejected`), pipeline breakdown bar, and recent applications.
2. **Record an Application (Add Internship):** Submit a validated form with company, role, date, location, work mode, stipend, status, and notes.
3. **Manage Pipeline (Applications):** Search by company or role, filter by status, switch between Table and Card views, edit details (`/edit/:id`), and delete records with a confirmation modal.

---

## Key Features & Functionality

- **Dashboard Overview**: Real-time application statistics aggregated directly from MongoDB (`Total Applications`, `Applied`, `Interview Scheduled`, `Selected`, and `Rejected`), a visual pipeline breakdown bar, and the 5 most recent applications.
- **Add & Edit Internships**: Reusable validated form capturing Company Name, Job Role, Application Date, Location, Work Mode (`Remote`, `On-site`, `Hybrid`), Stipend, Application Status, and Notes.
- **Manage Applications**:
  - Toggle between **Table** and **Card** layouts.
  - Debounced **search** by company name or job role (case-insensitive, safe regex escaping).
  - **Filter** by application status using either quick pills or the dropdown menu.
  - **Edit** any existing application via `/edit/:id`.
  - **Delete** applications with a confirmation modal dialog.
- **Modern Responsive UI**: Collapsible sidebar on mobile, sticky topbar with live API/database connection indicator, loading states, empty states, error banners with retry, and toast notifications.
- **Backend REST API**: Express API with Mongoose schema validation, dedicated request validation middleware, ObjectId checking, centralized error handling, CORS configuration, and environment-based MongoDB credentials.

---

## Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, React Router DOM, Axios, Lucide React, HTML5, CSS3, JavaScript |
| **Backend** | Node.js, Express.js, CORS, `dotenv` |
| **Database** | MongoDB (Atlas / Local), Mongoose ODM |
| **Version Control** | Git & GitHub |
| **AI Review Tool** | Code0 (CodeZero VS Code Extension) |

---

## Screenshots

### 1. Dashboard Overview
Displays live KPI cards aggregated from MongoDB, the application pipeline distribution bar, recent applications, and the live **API & DB Connected** status badge.

![InternTrack Dashboard](./screenshots/dashboard.jpg)

### 2. Add Internship & Form Validation
Validates required fields (`Company Name`, `Job Role`, `Location`, `Application Date`) with clear inline error feedback before sending requests to the backend.

![Add Internship Validation](./screenshots/add-internship-validation.jpg)

### 3. Manage Applications (Table / Card Views, Search & Filter)
Supports searching by company or role, filtering by status via dropdown or quick pills, switching between Table and Card views, and triggering Edit or Delete actions.

![Manage Applications](./screenshots/manage-applications.jpg)

### 4. Edit Internship Application
Pre-loads existing application details from MongoDB by ID (`/edit/:id`) so students can update status, stipend, location, work mode, or notes.

![Edit Internship](./screenshots/edit-internship.jpg)

---

## Application Architecture

InternTrack follows a clean separation of concerns between the React frontend, Express REST API backend, and MongoDB database:

```text
React + Vite Frontend (localhost:5173)
        │  Axios HTTP requests (JSON)
        ▼
Express.js REST API (localhost:5000/api)
  ├── Routes       (/api/health, /api/internships, /api/internships/stats, /:id)
  ├── Middleware   (Input validation, ObjectId check, 404 & error handler)
  └── Controllers  (CRUD operations & MongoDB aggregation)
        │  Mongoose ODM
        ▼
MongoDB Database (Atlas / Local)
  └── internships collection
```

### Project Structure

```text
InternTrack/
├── .gitignore
├── README.md
├── CODE0-ACTIVITIES.md                    # Code0 development & review activity log
├── TESTING.md                             # Manual testing documentation (10 scenarios)
├── screenshots/                           # Application screenshots
│   ├── dashboard.jpg
│   ├── add-internship-validation.jpg
│   ├── manage-applications.jpg
│   └── edit-internship.jpg
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── src/
│       ├── config/
│       │   └── db.js                      # Connects Mongoose to MongoDB via MONGODB_URI
│       ├── models/
│       │   └── Internship.js              # Mongoose schema, enums, validation, and indexes
│       ├── controllers/
│       │   └── internshipController.js    # CRUD handlers + MongoDB stats aggregation
│       ├── routes/
│       │   └── internshipRoutes.js        # Express REST route definitions
│       ├── middleware/
│       │   ├── validateInternship.js      # ObjectId and payload validation middleware
│       │   └── errorHandler.js            # 404 handler and centralized error middleware
│       └── server.js                      # Express app setup, CORS, /api/health, bootstrap
└── frontend/
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── assets/
        │   └── logo.svg                   # InternTrack brand mark
        ├── components/
        │   ├── Sidebar.jsx                # Responsive sidebar navigation
        │   ├── Topbar.jsx                 # Sticky header with API status & quick action
        │   ├── StatCard.jsx               # KPI card component for the dashboard
        │   ├── StatusBadge.jsx            # Color-coded status pill badge
        │   ├── ApplicationTable.jsx       # Dual Table & Card view component
        │   ├── InternshipForm.jsx         # Reusable Add / Edit internship form
        │   ├── ConfirmModal.jsx           # Delete confirmation dialog
        │   ├── LoadingState.jsx           # Loading spinner component
        │   ├── EmptyState.jsx             # Empty state call-to-action component
        │   └── Toast.jsx                  # Toast notification provider and hook
        ├── pages/
        │   ├── DashboardPage.jsx          # Statistics cards, pipeline bar, recent list
        │   ├── ApplicationsPage.jsx       # Search, filter, table/cards, delete workflow
        │   └── AddInternshipPage.jsx      # Add (/add) and Edit (/edit/:id) page
        ├── services/
        │   ├── api.js                     # Axios client, error parser, and API methods
        │   └── formatters.js              # Shared enums and UTC-safe date formatters
        ├── App.jsx                        # Router, layout shell, health polling
        ├── main.jsx                       # React entry point
        └── index.css                      # Complete responsive SaaS CSS design system
```

---

## Prerequisites

- **Node.js** v18 or higher (v20/v24 recommended)
- **npm** v9 or higher
- **MongoDB** — either:
  - A local MongoDB Community Server running at `mongodb://127.0.0.1:27017`, **or**
  - A MongoDB Atlas cloud cluster connection string (`mongodb+srv://...`), **or**
  - Docker: `docker run -d -p 27017:27017 --name interntrack-mongo mongo:7`

---

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/Mahek3115/InternTrack.git
cd InternTrack
```

### 2. Configure and install the Backend
```bash
cd backend
npm install
cp .env.example .env
```

> On **Windows PowerShell**, use `Copy-Item .env.example .env` instead of `cp`.

Open `backend/.env` and configure your environment variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/interntrack
CLIENT_ORIGIN=http://localhost:5173
```

> **Security:** Never commit your `.env` file or real database credentials to Git. `.gitignore` already excludes `.env`.

### 3. Configure and install the Frontend
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
```

> On **Windows PowerShell**, use `Copy-Item .env.example .env`.

Default `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Running the Application

Start MongoDB first (local service, Docker container, or Atlas cluster), then run:

### Terminal 1 — Backend API (`http://localhost:5000`)
```bash
cd backend
npm run dev
```
*(Uses Node's built-in `--watch` mode. For production/standard run without watch, use `npm start`.)*

### Terminal 2 — Frontend App (`http://localhost:5173`)
```bash
cd frontend
npm run dev
```

Visit **http://localhost:5173** in your browser.

### Building the Frontend for Production
```bash
cd frontend
npm run build
npm run preview
```

---

## REST API Endpoints

| Method | Endpoint | Description | Success Code |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Check API and MongoDB connection status | `200` |
| `GET` | `/api/internships/stats` | Get aggregated status counts + 5 recent entries | `200` |
| `GET` | `/api/internships?search=&status=` | List internships with optional search & status filter | `200` |
| `GET` | `/api/internships/:id` | Get a single internship application by ID | `200` |
| `POST` | `/api/internships` | Create a new internship application | `201` |
| `PUT` | `/api/internships/:id` | Update an existing internship application | `200` |
| `DELETE` | `/api/internships/:id` | Permanently delete an internship application | `200` |

### Allowed Enum Values
- **`workMode`**: `Remote`, `On-site`, `Hybrid`
- **`status`**: `Applied`, `Interview Scheduled`, `Selected`, `Rejected`

---

## Basic API Testing (cURL Examples)

See [TESTING.md](./TESTING.md) for all 10 documented test scenarios and results.

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Create an Internship Application (`POST`)
```bash
curl -X POST http://localhost:5000/api/internships \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "Acme Labs",
    "jobRole": "Full-Stack Intern",
    "applicationDate": "2026-12-19",
    "location": "Bengaluru, India",
    "workMode": "Hybrid",
    "stipend": "₹30,000/month",
    "status": "Applied",
    "notes": "Referred by college alumni."
  }'
```

### 3. Get All Applications (`GET`)
```bash
curl http://localhost:5000/api/internships
```

### 4. Search & Filter (`GET`)
```bash
curl "http://localhost:5000/api/internships?search=Acme&status=Applied"
```

### 5. Dashboard Statistics (`GET`)
```bash
curl http://localhost:5000/api/internships/stats
```

### 6. Update an Application (`PUT`)
Replace `<ID>` with the `_id` returned by `POST`:
```bash
curl -X PUT http://localhost:5000/api/internships/<ID> \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Interview Scheduled",
    "notes": "Technical round scheduled for Friday."
  }'
```

### 7. Delete an Application (`DELETE`)
```bash
curl -X DELETE http://localhost:5000/api/internships/<ID>
```

### 8. Verify Validation Error Handling (`400`)
```bash
curl -X POST http://localhost:5000/api/internships \
  -H "Content-Type: application/json" \
  -d '{ "companyName": "" }'
```

---

## AI Development Experience – Code0

[Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) was used during the development and review of InternTrack.

### Development Activities

1. **Project Architecture Analysis**
   - *How it helped:* Reviewed the folder structure and traced how the React frontend, Express backend, middleware, controllers, and MongoDB database connect.
   - *Independently verified:* Followed live API calls from Axios to Express routes and Mongoose while running both servers locally.
   - *Outcome:* Clear separation of concerns documented across `frontend/` and `backend/`.

2. **CRUD Operations Analysis**
   - *How it helped:* Reviewed Create, Read, Update, and Delete handlers and REST endpoint flows.
   - *Independently verified:* Tested full CRUD operations in the browser against MongoDB Atlas and checked responses via PowerShell and `cURL`.
   - *Outcome:* Verified persistent database storage and real-time dashboard statistics.

3. **Validation and Error Handling Review**
   - *How it helped:* Examined form validation, backend validation middleware, invalid IDs, malformed JSON handling, and API error responses.
   - *Independently verified:* Triggered client-side validation errors, sent malformed/invalid API requests (`400`/`404`/`503`), and verified frontend behavior when the backend is offline.
   - *Outcome:* Consistent validation and graceful error handling without app crashes.

4. **Testing Plan Preparation**
   - *How it helped:* Organized a 10-scenario testing plan covering CRUD, search/filter, validation, API errors, MongoDB connectivity, and frontend resilience.
   - *Independently verified:* Executed all 10 scenarios manually using browser testing, PowerShell, `cURL`, and MongoDB Atlas.
   - *Outcome:* Documented results (`TC-01` to `TC-10`) in [TESTING.md](./TESTING.md).

See [CODE0-ACTIVITIES.md](./CODE0-ACTIVITIES.md) for the full activity log.

---

## Known Limitations

- **Single-user scope:** Authentication and multi-user accounts are intentionally out of scope for this MVP.
- **No automated test runner:** Tests were executed manually via browser, PowerShell, and `cURL` (no Jest/Vitest suite yet).
- **No pagination or export:** Suitable for typical student application lists; pagination and CSV export can be added later.
- **No interview reminders:** Email/calendar notifications are not yet implemented.
- **Database dependency:** Requires a running MongoDB instance or Atlas cluster configured in `backend/.env` (no mock data fallback).

---

## Troubleshooting

- **`MONGODB_URI is not defined`**: Ensure you copied `backend/.env.example` to `backend/.env`.
- **`ECONNREFUSED 127.0.0.1:27017`**: Local MongoDB is not running. Start MongoDB service, run the Docker command above, or point `MONGODB_URI` to MongoDB Atlas.
- **CORS error in browser**: Verify `CLIENT_ORIGIN` in `backend/.env` matches the exact URL of the Vite frontend (default `http://localhost:5173`).
