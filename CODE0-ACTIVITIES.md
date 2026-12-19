# Code0 Activities – InternTrack

[Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) was used during the development and review of the InternTrack MERN Stack project.

## Activities Completed

### 1. Project Architecture Analysis
- **How Code0 helped:** Reviewed the repository layout and helped map how the React frontend, Express REST API backend, middleware, controllers, and MongoDB database interact.
- **What I independently verified:** Traced the live request flow from the browser UI through Axios (`frontend/src/services/api.js`) to the Express routes and Mongoose model while running both servers locally.
- **Final outcome:** Clear, maintainable separation of concerns across `frontend/` and `backend/` folders, documented in `README.md`.

### 2. CRUD Operations Analysis
- **How Code0 helped:** Reviewed the Create, Read, Update, and Delete handlers and API endpoint flow for internship applications (`/api/internships`, `/api/internships/stats`, and `/api/internships/:id`).
- **What I independently verified:** Tested creating, viewing, updating, searching, filtering, and deleting internship records directly in the browser against MongoDB Atlas, plus verified responses via PowerShell and `cURL`.
- **Final outcome:** Confirmed end-to-end CRUD persistence and live dashboard stat aggregation backed by MongoDB Atlas.

### 3. Validation and Error Handling Review
- **How Code0 helped:** Examined client-side form validation, backend validation middleware, invalid ObjectId handling, malformed JSON handling, and API error response formats.
- **What I independently verified:** Submitted empty/invalid form fields in the UI (checking inline error messages) and sent invalid requests (empty fields, invalid status filter, invalid ID, malformed JSON) to the backend to verify `400`, `404`, and `503` responses, as well as stopping the backend to confirm the frontend displays the disconnected state without crashing.
- **Final outcome:** Reliable error messaging on both frontend and backend with no silent failures or app crashes.

### 4. Testing Plan Preparation
- **How Code0 helped:** Helped organize a structured testing plan covering 10 practical scenarios across CRUD operations, search/filter, validation, API errors, MongoDB connectivity, and frontend resilience.
- **What I independently verified:** Executed all 10 scenarios manually using browser testing, PowerShell, `cURL`, and MongoDB Atlas, and recorded the results in [TESTING.md](./TESTING.md).
- **Final outcome:** Complete test documentation (`TC-01` through `TC-10`) confirming major workflows and error paths.

## Tools Used

- Code0 VS Code Extension (`frigga.code0`)
- GitHub
- MERN Stack (MongoDB Atlas, Express.js, React + Vite, Node.js)
- Browser Testing, PowerShell, and `cURL`
