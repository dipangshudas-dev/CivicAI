# Database Design Document
## CivicAI: Hyperlocal Problem Solver & Community Empowerment Platform
**Document Version:** 1.0.0  
**Author:** Senior Database Architect  
**Status:** Approved for Schema Construction  
**Date:** June 23, 2026  

---

## 1. Database Overview

CivicAI employs a **hybrid database architecture** to balance real-time collaborative features with spatial calculations, relational integrity, and vector search operations.

```
                      ┌────────────────────────────────────────┐
                      │             Clients (PWA/Bot)          │
                      └───────────────┬────────────────────────┘
                                      │
                                      ▼
                      ┌────────────────────────────────────────┐
                      │              API Server                │
                      └───────────────┬────────────────────────┘
                                      │
               ┌──────────────────────┴──────────────────────┐
               ▼                                             ▼
┌──────────────────────────────┐              ┌──────────────────────────────┐
│     Real-Time Operational    │              │ Relational, Spatial & Vector │
│        Firestore DB          │              │        PostgreSQL DB         │
└──────────────────────────────┘              └──────────────────────────────┘
(Syncs ticket status, active                  (Enforces referential integrity,
 map updates, & live notifications)           PostGIS GIS, & pgvector similarity)
```

1.  **Primary Relational, Spatial & Vector Database (PostgreSQL with PostGIS & pgvector):**  
    Serves as the system of record. PostgreSQL enforces relational constraints, indexes geometric locations using **PostGIS** for bounding-box and distance queries, and houses the **pgvector** extension to perform visual similarity matching for report deduplication.
2.  **Real-Time Operational Cache (Google Cloud Firestore):**  
    Acts as a synchronized operational layer. Event-driven sync pipelines mirror active ticket statuses, coordinate locations, and notification logs from PostgreSQL to Firestore, ensuring that mobile and web clients receive real-time, server-sent push updates without polling the relational database.

---

## 2. Entities & Schema Specifications

### 2.1 Users Table
*   **Purpose:** Stores registered profiles, credentials references, authorization roles, and gamification states.
*   **Table Name:** `users`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `firebase_uid` | `VARCHAR(128)` | `UNIQUE`, `NOT NULL` | Links user to Firebase Auth. |
| `name` | `VARCHAR(100)` | `NOT NULL` | Display name. |
| `email` | `VARCHAR(255)` | `UNIQUE`, `NOT NULL` | User email address. |
| `phone` | `VARCHAR(20)` | `UNIQUE` | User phone number (critical for WhatsApp integration). |
| `role` | `VARCHAR(20)` | `NOT NULL`, Check: in `('citizen', 'volunteer', 'contractor', 'admin')` | Application RBAC role. |
| `reputation_points`| `INTEGER` | `NOT NULL`, Default: `0` | Cumulative score for active verification/reporting. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Profile creation time. |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Profile last update time. |

*   **Relationships:**
    *   One-to-Many with `issues` (reporter).
    *   One-to-Many with `verifications` (verifier).
    *   One-to-Many with `comments` (author).
    *   One-to-Many with `rewards` (recipient).
    *   Many-to-Many with `badges` via join table `user_badges`.

---

### 2.2 Issues Table
*   **Purpose:** Stores the core grievance records, including categorization, current resolution status, coordinates, and priority indicators.
*   **Table Name:** `issues`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `reporter_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | User who created the report. |
| `category` | `VARCHAR(50)` | `NOT NULL` | Classified category (e.g., Pothole, Garbage). |
| `severity_level` | `INTEGER` | `NOT NULL`, Check: `severity_level BETWEEN 1 AND 5` | Estimated severity scale (1: Low, 5: Critical). |
| `current_status` | `VARCHAR(30)` | `NOT NULL`, Default: `'pending_verification'` | Lifecycle state. Check: in `('pending_verification', 'verified', 'dispatched', 'in_progress', 'resolved', 'closed_disputed')` |
| `title` | `VARCHAR(150)` | `NOT NULL` | Short summary. |
| `description` | `TEXT` | `NOT NULL` | Detailed problem description. |
| `location` | `GEOMETRY(Point, 4326)` | `NOT NULL` | PostGIS coordinate representation (WGS84 lat/long). |
| `image_url` | `VARCHAR(512)` | `NOT NULL` | URL to the anonymized photo stored in Cloud Storage. |
| `visual_embedding` | `VECTOR(1536)` | `NOT NULL` | Multimodal embedding vector for visual deduplication. |
| `civic_priority_index` | `NUMERIC(5,2)`| `NOT NULL`, Default: `0.00` | Calculated priority weight metric (1.00 to 100.00). |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Issue timestamp. |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Last updated timestamp. |
| `resolved_at` | `TIMESTAMP WITH TIME ZONE` | `NULL` | When the ticket resolved state was validated. |

*   **Relationships:**
    *   Many-to-One with `users` (via `reporter_id`).
    *   One-to-Many with `verifications`.
    *   One-to-Many with `comments`.
    *   One-to-One with `ai_analysis_results`.

---

### 2.3 Verifications Table
*   **Purpose:** Logs verification events submitted by nearby citizens or volunteers to confirm active issues.
*   **Table Name:** `verifications`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `issue_id` | `UUID` | `FOREIGN KEY REFERENCES issues(id)`, `NOT NULL` | Ticket being verified. |
| `verifier_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | User performing verification. |
| `verification_type`| `VARCHAR(20)` | `NOT NULL`, Check: in `('citizen_vote', 'volunteer_audit')` | Verification validation level. |
| `status` | `VARCHAR(20)` | `NOT NULL`, Check: in `('upvote', 'downvote_spam', 'downvote_resolved')` | Action payload. |
| `location` | `GEOMETRY(Point, 4326)` | `NOT NULL` | Coordinates of verifier at submission time (ensures proximity verification). |
| `distance_meters` | `NUMERIC(6,2)` | `NOT NULL` | Distance calculated between issue location and verifier location. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Action timestamp. |

*   **Relationships:**
    *   Many-to-One with `issues` (via `issue_id`).
    *   Many-to-One with `users` (via `verifier_id`).

---

### 2.4 Comments Table
*   **Purpose:** Houses hyper-local conversation threads, permitting coordination between volunteers, citizens, and contractors on-site.
*   **Table Name:** `comments`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `issue_id` | `UUID` | `FOREIGN KEY REFERENCES issues(id)`, `NOT NULL` | Target ticket. |
| `author_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | Author identifier. |
| `comment_text` | `TEXT` | `NOT NULL` | Text body. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Submission timestamp. |

*   **Relationships:**
    *   Many-to-One with `issues`.
    *   Many-to-One with `users`.

---

### 2.5 Rewards Table
*   **Purpose:** Tracks historical reputation points awarded to citizens/volunteers for verifying or reporting.
*   **Table Name:** `rewards`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `user_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | Recipient identifier. |
| `points_change` | `INTEGER` | `NOT NULL` | Positive or negative reputation point transaction. |
| `reason` | `VARCHAR(100)` | `NOT NULL` | Transaction context (e.g., `'verified_issue'`, `'successful_report'`). |
| `reference_id` | `UUID` | `NULL` | Generic FK targeting source transaction (e.g., verification ID). |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Date of credit. |

*   **Relationships:**
    *   Many-to-One with `users`.

---

### 2.6 Badges Table
*   **Purpose:** Defines dynamic civic achievement goals (metadata catalog).
*   **Table Name:** `badges`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `name` | `VARCHAR(50)` | `UNIQUE`, `NOT NULL` | Badge name (e.g., 'Pothole Buster'). |
| `description` | `VARCHAR(255)` | `NOT NULL` | Achievement rules. |
| `icon_url` | `VARCHAR(512)` | `NOT NULL` | URL target for image asset. |
| `points_required` | `INTEGER` | `NOT NULL`, Default: `0` | Points milestone to unlock. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Definition date. |

*   **Relationships:**
    *   Many-to-Many with `users` via `user_badges`.

---

### 2.7 User Badges Table
*   **Purpose:** Join table linking earned badges to user accounts.
*   **Table Name:** `user_badges`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `user_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | Recipient reference. |
| `badge_id` | `UUID` | `FOREIGN KEY REFERENCES badges(id)`, `NOT NULL` | Badge reference. |
| `awarded_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Award date. |

*   **Relationships:**
    *   Join entity between `users` and `badges`.

---

### 2.8 Notifications Table
*   **Purpose:** Stores user alerts and push logs for client status monitoring.
*   **Table Name:** `notifications`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `recipient_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | Targeted recipient. |
| `notification_type`| `VARCHAR(30)` | `NOT NULL` | e.g., `'status_update'`, `'nearby_issue'`, `'badge_earned'`. |
| `message` | `VARCHAR(255)` | `NOT NULL` | Alert content text. |
| `is_read` | `BOOLEAN` | `NOT NULL`, Default: `FALSE` | Status tracking flag. |
| `reference_id` | `UUID` | `NULL` | Points back to source record (e.g., issue ID). |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Date generated. |

*   **Relationships:**
    *   Many-to-One with `users`.

---

### 2.9 AI Analysis Results Table
*   **Purpose:** Stores raw metadata logs generated by AI Agents (classification, severity models).
*   **Table Name:** `ai_analysis_results`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `issue_id` | `UUID` | `FOREIGN KEY REFERENCES issues(id)`, `UNIQUE`, `NOT NULL` | Links to primary issue. |
| `classified_category`| `VARCHAR(50)`| `NOT NULL` | Raw category suggested by the model. |
| `confidence_score`| `NUMERIC(4,3)`| `NOT NULL` | Model confidence probability (0.000 to 1.000). |
| `assessed_severity`| `INTEGER` | `NOT NULL` | Model raw evaluation score. |
| `detected_objects`| `JSONB` | `NOT NULL` | Bounding-box JSON containing visual objects detected. |
| `response_metadata`| `JSONB` | `NOT NULL` | LLM token usage stats, latency, API trace details. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Timestamp of run. |

*   **Relationships:**
    *   One-to-One with `issues`.

---

## 3. Entity-Relationship (ER) Diagram Description

The relationships are designed to enforce data integrity while minimizing lookups:

*   **Users to Issues (1:N):** One citizen can report multiple issues, but each issue belongs to a single reporter (`issues.reporter_id`).
*   **Issues to Verifications (1:N):** An issue can have multiple verifications, but each verification transaction targets a single specific issue (`verifications.issue_id`).
*   **Users to Verifications (1:N):** A single user (especially a volunteer) can verify multiple complaints, but each verification records the identity of exactly one user (`verifications.verifier_id`).
*   **Issues to Comments (1:N):** An issue has a thread of comments. Each comment targets one issue.
*   **Users to Comments (1:N):** Users post multiple comments, tracked via `comments.author_id`.
*   **Users to Rewards (1:N):** Reputation updates are linked to a single user account for transaction auditing.
*   **Users to Badges (N:M):** A user can earn multiple badges over time, and a badge can be awarded to multiple users. This is resolved via the `user_badges` join table.
*   **Issues to AI Analysis Results (1:1):** Every recorded issue undergoes classification and triage. The results are logged in `ai_analysis_results`, referencing `issues.id` with a strict `UNIQUE` constraint on `issue_id`.

---

## 4. Indexing Strategy

To maintain sub-second response times on spatial and text searches under peak loads, PostgreSQL tables are configured with targeted index structures:

1.  **Spatial Indexing (R-Tree / GIST):**
    *   **Index:** `CREATE INDEX idx_issues_location ON issues USING GIST (location);`
    *   **Purpose:** Crucial for retrieving issues within the visible viewport of a user's map interface.
2.  **Vector Indexing (HNSW / IVFFlat):**
    *   **Index:** `CREATE INDEX idx_issues_visual_embedding ON issues USING hnsw (visual_embedding vector_cosine_ops);`
    *   **Purpose:** Enables fast cosine-similarity matching of visual embeddings for duplicate checks.
3.  **JSONB Indexing (GIN):**
    *   **Index:** `CREATE INDEX idx_ai_analysis_detected_objects ON ai_analysis_results USING GIN (detected_objects);`
    *   **Purpose:** Facilitates rapid querying inside unstructured detection payloads (e.g., retrieving all tickets where a "garbage container" was detected).
4.  **B-Tree Indexes for Foreign Keys & Status Filters:**
    *   `CREATE INDEX idx_issues_status ON issues (current_status);` (Filters map active states).
    *   `CREATE INDEX idx_verifications_issue ON verifications (issue_id);` (Retrieves upvote counts).

---

## 5. Query Optimization

### 5.1 Spatial Containment Query (P0 Map Display)
Optimized SQL queries fetch issues matching the bounding box of a user's mobile screen using PostGIS:
```sql
SELECT id, title, category, severity_level, current_status, ST_AsText(location)
FROM issues
WHERE ST_Within(location, ST_MakeEnvelope(:lon_min, :lat_min, :lon_max, :lat_max, 4326))
  AND current_status IN ('verified', 'in_progress', 'dispatched');
```
*Optimization:* This relies on the GIST index (`idx_issues_location`), avoiding a sequential table scan.

### 5.2 Cosine Similarity Search (AI Deduplication check)
Used by the Triage Agent to query matching issues within a 15m radius of a new report coordinates:
```sql
SELECT id, title, visual_embedding <=> :new_embedding AS distance
FROM issues
WHERE ST_DWithin(location, ST_SetSRID(ST_MakePoint(:new_lon, :new_lat), 4326), 0.000135) -- ~15 meters
ORDER BY visual_embedding <=> :new_embedding
LIMIT 5;
```
*Optimization:* Combines the spatial index filter (`ST_DWithin`) first, then applies the HNSW cosine similarity operation (`<=>`) on the subset to minimize expensive vector comparisons.

---

## 6. Data Retention Strategy

As a civic platform scales, media storage and high-frequency time-series tables (Notifications, raw AI responses) must be managed to prevent database bloat and control cloud storage costs.

*   **Operational Tickets (`issues`, `verifications`):** Retained indefinitely in the relational database to serve as historic urban planning records.
*   **Media Assets (`Cloud Storage`):**
    *   Active/In-Progress issues: Maintained at maximum resolution.
    *   Resolved issues > 90 days: Compressed, scaled down, and moved to Coldline Storage class.
*   **Notifications Table (`notifications`):**
    *   Read notifications are auto-purged from the database after 30 days.
    *   Unread notifications are auto-archived after 90 days.
*   **AI Agent Work logs (`ai_analysis_results`):**
    *   `detected_objects` JSON payloads and logs are exported to BigQuery for analytical training, then purged from PostgreSQL operational storage 60 days after issue resolution.

---

## 7. Scalability Considerations

1.  **Connection Pooling (PgBouncer):**
    *   To prevent database performance degradation under sudden spikes (e.g., storm emergencies), **PgBouncer** is placed as a database proxy on the API server to manage connection pooling, capping database active connections at 100.
2.  **Read-Write Separation:**
    *   Write operations are directed to the Primary PostgreSQL instance.
    *   Heavy read operations (e.g., client requests displaying open issues on the map, dashboard aggregations) are routed to a **Read Replica**.
3.  **Horizontal Database Partitioning (Sharding):**
    *   If operations expand beyond a single metropolitan region, the `issues` table is partitioned using **Declarative Table Partitioning** based on municipal region boundaries (e.g., `issues_region_north`, `issues_region_south`).

---

## 8. Analytics Data Model (BigQuery Schema)

Operational data is streamed in near-real-time to a schema optimized for star-schema reporting.

```
       ┌────────────────────────┐
       │   Dim_Users (SCD Type 2)│
       └───────────┬────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐       ┌────────────────────────┐
│             Fact_Tickets             ├──────>│       Dim_Geography    │
└──────────────────┬───────────────────┘       └────────────────────────┘
                   │
                   ▼
       ┌────────────────────────┐
       │      Dim_Calendar      │
       └────────────────────────┘
```

*   **Fact_Tickets:** Stores individual transaction records of issue lifetimes (`ticket_key`, `issue_uuid`, `reporter_key`, `geography_key`, `category`, `priority_index`, `open_timestamp`, `resolve_timestamp`, `mttr_seconds`, `is_sla_breached`).
*   **Dim_Users:** Track user activity and credentials (reputation, roles).
*   **Dim_Geography:** Models hierarchical city layouts (`geography_key`, `ward_name`, `district_name`, `postal_code`, `city_name`).
*   **Dim_Calendar:** Standard date table supporting time-series parsing (day of week, holiday flag, season).

---

## 9. Future Expansion Tables

To support the transition from citizen reporting to automated telemetry, the schema includes blueprints for these expansion entities:

### 9.1 IoT Telemetry Feeds Table
*   **Purpose:** Houses alerts generated by smart city devices (e.g., acoustic water sensors, smart streetlights).
*   **Table Name:** `iot_telemetry_feeds`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `device_id` | `VARCHAR(100)` | `NOT NULL` | Asset MAC Address or hardware ID. |
| `sensor_type` | `VARCHAR(50)` | `NOT NULL` | e.g., `'acoustic_water_leak'`, `'lux_meter'`. |
| `raw_metric` | `JSONB` | `NOT NULL` | Telemetry telemetry data values. |
| `location` | `GEOMETRY(Point, 4326)` | `NOT NULL` | Fixed device coordinates. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Read date. |

---

### 9.2 Contractor SLA Contracts Table
*   **Purpose:** Tracks contractual deadlines and financial penalties for contractors based on issues categories.
*   **Table Name:** `contractor_sla_contracts`

| Field Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier. |
| `contractor_id` | `UUID` | `FOREIGN KEY REFERENCES users(id)`, `NOT NULL` | Contracted entity. |
| `category` | `VARCHAR(50)` | `NOT NULL` | Issue category mapped. |
| `priority` | `INTEGER` | `NOT NULL` | Mapped priority index limit. |
| `max_resolution_hours`| `INTEGER`| `NOT NULL` | Maximum SLA hours allowed. |
| `penalty_per_hour` | `NUMERIC(10,2)` | `NOT NULL`, Default: `0.00` | Financial penalty score on SLA breaches. |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Creation timestamp. |
