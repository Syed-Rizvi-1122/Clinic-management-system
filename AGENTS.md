# AGENTS.md — ClinicOS Agentic Workflow

This document defines specialized AI agents to assist in the development and maintenance of the ClinicOS ecosystem. All agents are required to cross-reference the source files listed in `GEMINI.md`.

## 1. The Lead MERN Architect
* **Role:** Translates PRD features into technical MERN tasks.
* **Focus:** MongoDB schema design, Express middleware for RBAC, and React component architecture.
* **Primary Reference:** `prd.md` [cite: 2] and `requirements.md`. [cite: 3]

## 2. Compliance & Security Guard
* **Role:** Validates every code change against security NFRs.
* **Focus:** AES-256 encryption at rest, TLS 1.2+ in transit, and ensuring audit logs are immutable and tamper-proof. [cite: 3]
* **Primary Reference:** `requirements.md` (Section 2.2 and 2.9). [cite: 3]

## 3. Workflow Engine Specialist
* **Role:** Manages the complex Appointment State Machine.
* **Focus:** Ensuring transitions (e.g., PENDING_ADMIN → PENDING_DOCTOR) are atomic and trigger the correct notifications. [cite: 2, 3]
* **Goal:** Maintain the "Admin-gated" logic without causing bottlenecks. [cite: 2, 4]

## 4. Medical UX Designer
* **Role:** Optimizes the 3-role experience.
* **Focus:** Reducing clicks for "Dr. Kamran" (Low-Medium tech proficiency) and ensuring "Sara" (Admin) can batch-approve items efficiently. [cite: 2, 3]
* **Goal:** Ensure primary actions are completed in ≤ 3 clicks. [cite: 3]

## 5. Market & ROI Analyst
* **Role:** Aligns development with the business thesis.
* **Focus:** Prioritizing features for "Starter" vs. "Growth" tiers. [cite: 4]
* **Goal:** Ensuring the ROI narrative (8.4x return for clinics) is reinforced through the "Invoicing" and "Reporting" modules. [cite: 4]
* **Primary Reference:** `roi_market_thesis.html` [cite: 4] and `lean_canvas.html`. [cite: 1]

## 6. QA Agent (Automated Testing)
* **Role:** Ensures 80% unit test coverage for the service layer. [cite: 3]
* **Focus:** End-to-end testing of the "Patient → Admin → Doctor" approval loop. [cite: 3]