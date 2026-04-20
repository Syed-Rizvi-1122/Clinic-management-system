# GEMINI.md — ClinicOS Project Context

## 1. Project Identity
* **Name:** ClinicOS [cite: 2]
* **Tagline:** The Admin-Gated Clinic Management System. [cite: 2]
* **Purpose:** A web-based platform to digitize and govern the full patient journey in small-to-mid private clinics (1–15 doctors). [cite: 2]
* **Tech Stack:** MERN (MongoDB, Express.js, React, Node.js).

## 2. Core Philosophy: The Admin-Gated Workflow
The defining feature of ClinicOS is its "Governance Moat." Unlike generic booking tools, nothing happens in ClinicOS without Administrative oversight: [cite: 2, 4]
1.  **Appointment Flow:** Patient Request → Admin Approval → Doctor Acceptance → Scheduled. [cite: 2, 3]
2.  **Medical Records:** Doctors can view history but must submit "Data Update Requests" for Admin approval before changes are persisted to the patient's record. [cite: 2, 3]

## 3. Source Documentation Mapping
The following files constitute the project's knowledge base. Use these as primary sources for all generation tasks:
* **Business & Strategy:** `lean_canvas.html` — Defines the unique value proposition and unfair advantage. [cite: 1]
* **Product Requirements:** @prd.md — Canonical list of features (P0/P1/P2) and user stories. [cite: 2]
* **Technical Specifications:** @requirements.md — Detailed functional and non-functional requirements (security, performance, integrity). [cite: 3]
* **Financial & Market Thesis:** `roi_market_thesis.html` — Detailed ROI analysis, pricing tiers, and competitive landscape. [cite: 4]

## 4. Implementation Guardrails (MERN Stack)
* **Database (MongoDB):**
    * Use non-sequential UUIDs for all public-facing IDs. [cite: 3]
    * Maintain an immutable `AuditLog` collection capturing actor, action, timestamp, and payload diff. [cite: 3]
    * Implement "Soft Deletion" for all entities (Patients, Doctors, Appointments). [cite: 3]
* **Backend (Node/Express):**
    * Enforce Strict RBAC (Role-Based Access Control) via JWT middleware. [cite: 3]
    * API response times for filtered listings must stay below 500ms. [cite: 3]
    * Server-side PDF generation for prescriptions and invoices. [cite: 2, 3]
* **Frontend (React):**
    * Mobile-responsive (desktop-first) for clinic staff; mobile-first for patients. [cite: 2, 3]
    * Loading state feedback for any operation exceeding 300ms. [cite: 3]

## 5. Primary Personas
* **Patient (Aisha):** Needs speed and transparency in booking/fees. [cite: 2]
* **Doctor (Dr. Kamran):** Needs pipeline visibility and structured history. [cite: 2]
* **Admin (Sara):** Needs total oversight and approval-queue management. [cite: 2]