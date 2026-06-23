# Hackathon Development Roadmap & Execution Guide
## CivicAI: Hyperlocal Problem Solver & Community Empowerment Platform
**Document Version:** 1.0.0  
**Author:** Senior Engineering Manager & Hackathon Mentor  
**Timeline:** June 22 – June 29, 2026  
**Status:** Released to Development Team  

---

## 1. MVP Definition vs. Stretch Goals

### MVP Definition (Core Build - Non-Negotiable)
The MVP must prove the loop: **Report** (via Mobile Web/WhatsApp Mock) → **AI Auto-Triage** (Category/Severity/Location check) → **Volunteer Verification** → **Status Progression** → **Contractor Resolution** → **AI Resolution Audit**.
*   *Frontend:* Responsive Next.js Web App with a map layout showing active markers.
*   *Backend:* Node.js on Cloud Run communicating with Firestore and PostgreSQL (PostGIS/pgvector).
*   *AI integration:* Vertex AI/Gemini 1.5 Flash endpoint for image categorization and before/after verification.
*   *Auth:* Firebase OTP phone authentication.

### Stretch Goals (To be implemented ONLY if MVP is fully locked by June 26)
*   *Real-time SLA Alerting Engine:* Automated escalation dispatcher notifying mock municipal emails.
*   *Gamified Civic Badges Grid:* Dynamic points credits and animated profile badge rewards.
*   *Speech Voice-to-Text:* Translating local dialect audio recordings into clean problem reports.

---

## 2. Structured Milestones (M1 - M8)

### Milestone 1: Foundation (M1)
*   **Goal:** Spin up development infrastructure, setup databases, configure auth gates, and confirm pipeline connectivity.
*   **Deliverables:**
    1.  Initialized repository with Next.js (Frontend) and Express/TypeScript (Backend).
    2.  Active Google Cloud Project with Firebase Firestore, Storage, and Cloud SQL (PostgreSQL with PostGIS/pgvector).
    3.  Configured Firebase Auth OTP signup endpoint.
*   **Priority:** Critical (P0)
*   **Estimated Time:** Day 1 (12-16 Hours)
*   **Risks:** Database permission issues or billing configuration delays on GCP.  
    *   *Mitigation:* Create a pre-configured sandbox environment immediately.
*   **Success Criteria:** Running local containers capable of making simple reads/writes to Postgres and Firestore.

### Milestone 2: Core Reporting Ingestion (M2)
*   **Goal:** Enable citizens to capture photos, record location pins, and submit issues via the PWA.
*   **Deliverables:**
    1.  Mobile-optimized Report screen utilizing device camera and HTML5 Geolocation API.
    2.  Media API endpoint that accepts multipart image uploads and generates signed URLs.
    3.  Firestore collection schema mapping ticket states.
*   **Priority:** Critical (P0)
*   **Estimated Time:** Day 2 (12-14 Hours)
*   **Risks:** Geolocation failures on mobile browsers or slow file upload pipelines.  
    *   *Mitigation:* Enable a manual pin drag fallback on the map component.
*   **Success Criteria:** A user can snap a photo on their phone, drag a map marker, and successfully submit a ticket to the database.

### Milestone 3: AI Analysis & Triage (M3)
*   **Goal:** Integrate the Triage Agent to classify, assess severity, and check for duplicates.
*   **Deliverables:**
    1.  Vertex AI / Gemini 1.5 Flash API connector configured with structured JSON instruction prompts.
    2.  Image similarity checker query leveraging pgvector matching embeddings.
    3.  Automated severity (1-5) and category classifier microservice.
*   **Priority:** Critical (P0)
*   **Estimated Time:** Day 3 (14-16 Hours)
*   **Risks:** Gemini API response latency or incorrect categorization of edge-case infrastructure hazards.  
    *   *Mitigation:* Use strict system instructions with negative examples, and implement manual classification fallbacks.
*   **Success Criteria:** Uploading a pothole photo automatically categorizes it as `Roadway Damage` and flags it with a severity rating within 3 seconds.

### Milestone 4: Community Verification (M4)
*   **Goal:** Implement the community voting consensus engine and localized verification queues.
*   **Deliverables:**
    1.  Interactive Map view with custom markers showing unverified tickets within a 500m radius of the user.
    2.  `verifications` database record schema checking user proximity.
    3.  Trigger function updating issue status to `Verified` once consensus thresholds are met.
*   **Priority:** High (P1)
*   **Estimated Time:** Day 4 (12 Hours)
*   **Risks:** Spoofed coordinates allowing off-site voting.  
    *   *Mitigation:* Enforce strict mathematical bounding box calculations in the backend API.
*   **Success Criteria:** Tapping upvote increments ticket consensus counts and automatically routes verified tickets to the dispatch table.

### Milestone 5: Contractor Dashboard & Analytics (M5)
*   **Goal:** Design the contractor portal and public analytics metrics charts.
*   **Deliverables:**
    1.  Contractor portal showing a prioritized list of active tickets sorted by the Civic Priority Index.
    2.  Work resolution submission portal (contractors upload "fixed" image).
    3.  BigQuery telemetry dashboard streaming resolution velocities (MTTR) and open ticket counts.
*   **Priority:** High (P1)
*   **Estimated Time:** Day 5 (12-14 Hours)
*   **Risks:** Real-time data streaming delays between Firestore and analytics views.  
    *   *Mitigation:* Direct database queries to read-replicas for mock analytical reports.
*   **Success Criteria:** A mock contractor can mark a ticket as fixed and submit an image, prompting an automatic audit trigger.

### Milestone 6: Resolution Audit & Gamification (M6)
*   **Goal:** Complete the closed-loop VLM resolution verification audit and credit user rewards points.
*   **Deliverables:**
    1.  Resolution Verification Agent running visual structural matches between before/after photos.
    2.  Database triggers crediting user reputation points for successful resolutions.
    3.  Profile screen showing unlocked badges and streak records.
*   **Priority:** Medium (P2)
*   **Estimated Time:** Day 6 (10-12 Hours)
*   **Risks:** False negatives in the before/after VLM audit due to changes in lighting or angles.  
    *   *Mitigation:* Set the audit agent to route low-confidence mismatches to a volunteer review queue rather than direct rejection.
*   **Success Criteria:** Submitting a correct before/after photo pairing successfully closes the ticket and awards points; mismatched photos trigger an audit warning.

### Milestone 7: Deployment & Optimization (M7)
*   **Goal:** Deploy code to production, optimize asset compression, and perform load testing.
*   **Deliverables:**
    1.  Production-ready deployment on Firebase Hosting (Frontend) and Cloud Run (Backend API).
    2.  Setup of Cloud Armor rules and client-side PII face/plate blurring filters.
    3.  Automated database index optimizations (GIST spatial indexes and pgvector tables).
*   **Priority:** High (P1)
*   **Estimated Time:** Day 7 (10-12 Hours)
*   **Risks:** Production deployment environment configuration mismatches.  
    *   *Mitigation:* Perform staging deployments throughout the hackathon week.
*   **Success Criteria:** The live PWA loads in under 1.5 seconds on mobile connections and handles mock traffic loads.

### Milestone 8: Demo Preparation (M8)
*   **Goal:** Draft the judge slide deck, record the walkthrough demo, and configure sandbox data.
*   **Deliverables:**
    1.  5-slide visual presentation deck outlining the architecture and business value.
    2.  3-minute high-definition demo video walking through the reporting and verification loop.
    3.  Pre-configured seed data on the map to show an active, populated environment.
*   **Priority:** Critical (P0)
*   **Estimated Time:** Day 8 (12-16 Hours)
*   **Risks:** Incomplete demo scripts or last-minute system crashes.  
    *   *Mitigation:* Record the video walkthrough early using a local staging setup.
*   **Success Criteria:** A high-quality, continuous walkthrough video showing the end-to-end user loop.

---

## 3. Daily Execution Plan (June 22 – June 29)

```
[June 22: M1] ──► [June 23: M2 (Today)] ──► [June 24: M3] ──► [June 25: M4] ──► [June 26: M5] ──► [June 27: M6] ──► [June 28: M7] ──► [June 29: M8 Submission]
```

### Day 1 (June 22) - Milestone 1 (Foundation)
*   *Morning:* Repo setup, environment variable configuration, staging pipeline setups.
*   *Afternoon:* Spin up Firebase Auth, Firestore schemas, and connect PostgreSQL database.
*   *Evening:* Run baseline server-client ping checks and secure initial staging deployments.

### Day 2 (June 23 - Today) - Milestone 2 (Core Reporting)
*   *Morning:* Integrate mobile geolocation services and camera APIs into the Next.js reporting page.
*   *Afternoon:* Build the backend multipart file upload service and hook it to Cloud Storage.
*   *Evening:* Implement the interactive Mapbox map displaying report location pins.

### Day 3 (June 24) - Milestone 3 (AI Analysis Integration)
*   *Morning:* Build the Vertex AI SDK connector and draft prompt instructions for Gemini.
*   *Afternoon:* Set up the pgvector extension on the database and write the similarity query logic.
*   *Evening:* Combine visual categorization, coordinates deduplication, and automated severity outputs into the main triage flow.

### Day 4 (June 25) - Milestone 4 (Community Verification Loop)
*   *Morning:* Create the volunteer verification list page and spatial boundary checks in PostgreSQL.
*   *Afternoon:* Build the consensus upvoting mechanics and link them to ticket state updates.
*   *Evening:* Configure real-time status notifications for citizens when consensus is reached.

### Day 5 (June 26) - Milestone 5 (Contractor & Analytics)
*   *Morning:* Develop the Contractor Dashboard, displaying tickets prioritized by the Civic Priority Index.
*   *Afternoon:* Build the resolution photo upload endpoint and tie it to the ticket closing page.
*   *Evening:* Set up BigQuery data pipelines and construct the Looker Studio public metrics dashboard.

### Day 6 (June 27) - Milestone 6 (Audit & Gamification)
*   *Morning:* Write prompts for the Resolution Verification Agent to audit before/after photos.
*   *Afternoon:* Build the reputation rewards ledger and design the badges grid view.
*   *Evening:* Test the complete loop: ingestion → classification → voting → contractor upload → AI audit → point payout.

### Day 7 (June 28) - Milestone 7 (Deployment & Hardening)
*   *Morning:* Deploy frontend static builds to Firebase Hosting and backend APIs to Cloud Run.
*   *Afternoon:* Add client-side canvas filters for PII blurring (faces/license plates).
*   *Evening:* Populate the production database with realistic dummy records across the target city area.

### Day 8 (June 29) - Milestone 8 (Demo & Submission)
*   *Morning:* Draft, review, and finalize the presentation slides.
*   *Afternoon:* Script, record, and edit the 3-minute project walkthrough video.
*   *Evening:* Complete the hackathon platform submission form and submit CivicAI before the deadline.

---

## 4. Top 5 Winning Strategy

As a seasoned Hackathon Judge, I recommend focusing on these five strategies to place in the Top 5:

1.  **Lead with the Real-World Loop:** Many teams build static dashboards. Showcase a fully functioning loop—from a phone report to a contractor's upload and the AI audit.
2.  **Highlight the Agentic Design:** Clearly explain the multi-agent system. Diagram how Triage, Dispatch, and Audit agents coordinate work, moving beyond simple API calls.
3.  **Ensure a Polished UI/UX:** First impressions matter. A clean, modern visual design with responsive layouts and skeleton loading states will instantly score higher.
4.  **Acknowledge Integration Challenges:** Address the real world: governments won't install new software overnight. Explain your structured PDF/email fallback systems.
5.  **Address Data Quality & Privacy:** Implement client-side face and license plate blurring. Highlighting PII privacy measures in your demo shows production-level maturity.

---

## 5. Submission Checklist

*   [ ] **Code Repository:** Public GitHub link containing clean, documented, and modular code.
*   [ ] **Live PWA Link:** Working production URL hosted on Firebase Hosting.
*   [ ] **Demo Video:** 3-minute high-definition walkthrough uploaded to YouTube or Vimeo.
*   [ ] **Presentation Slides:** Link to a 5-slide PDF outlining architecture, agents, and impact metrics.
*   [ ] **WhatsApp sandbox number:** Clear testing instructions so judges can try the conversational bot.
*   [ ] **ReadMe Documentation:** Detailed setup instructions, architectural diagram, and lists of technologies used.

---

## 6. Demo Video Strategy (3-Minute Script Blueprint)

*   **0:00 – 0:30 (The Hook & Problem):** Visual intro showing street infrastructure defects. *"Every day, citizens navigate broken roads and dark streets. Traditional portals are a black box. Meet CivicAI..."*
*   **0:30 – 1:15 (The Citizen Flow):** Show a screen recording of the citizen web app or WhatsApp bot. Snap a photo of a pothole, send the location pin, and show the AI categorizing it and showing the map pin instantly.
*   **1:15 – 2:00 (The Agentic Engine):** Switch to a clean slide diagram. Explain the multi-agent system (Triage, Dispatch, Audit) and show the pgvector database deduplicating reports in real-time.
*   **2:00 – 2:45 (The Resolution & Audit):** Show the contractor's dashboard. A contractor uploads a "fixed" photo. The Resolution Audit Agent compares it with the "before" image and resolves the ticket, awarding point rewards.
*   **2:45 – 3:00 (Vision & Impact):** End with the public analytics dashboard and a call to action: *"CivicAI: Rebuilding trust in our communities."*

---

## 7. Judge Presentation Strategy (5-Slide Structure)

*   **Slide 1: Title & Hook:** CivicAI logo, project tagline, and team member names.
*   **Slide 2: The Core Problem & Gaps:** Bullet points highlighting traditional reporting bottlenecks and the value of civic transparency.
*   **Slide 3: Agentic Architecture Diagram:** Visual system layout showing the event-driven Google Cloud infrastructure (Gemini, Firestore, Cloud Run, BigQuery).
*   **Slide 4: Platform Demo Highlights:** Screenshots or GIFs of the live PWA, WhatsApp bot interface, and before/after verification slider.
*   **Slide 5: Business Impact & Roadmap:** Implementation timelines, pilot metrics, and future expansions (e.g., IoT integrations, predictive maintenance).
