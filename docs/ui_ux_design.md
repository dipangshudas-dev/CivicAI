# UI/UX Design Document
## CivicAI: Hyperlocal Problem Solver & Community Empowerment Platform
**Document Version:** 1.0.0  
**Author:** Senior Product Designer, UX Researcher & Design Director  
**Status:** Approved for Prototyping  
**Date:** June 23, 2026  

---

## 1. Design Vision

CivicAI’s design vision is: **"Empowering Action through Clarity and Trust."**  
We replace cold, industrial, bureaucratic administrative portals with a warm, human-centric, and community-driven interface. The UI reflects the cleanliness and transparency we want to bring to public infrastructure. It combines the speed of modern consumer applications with the credibility of government utilities, balancing clean geometric structures, rich color gradients, subtle shadow elevations, and microinteractions to keep the experience engaging.

---

## 2. User Experience Goals

*   **Frictionless Ingestion (Utility-First):** The average citizen should be able to submit a report in under 15 seconds. The reporting flow must minimize typing, prioritizing quick camera snapshots and automatic geolocational pins.
*   **Absolute Transparency (The Anti-Black-Box):** Users must have visible access to ticket state transitions, real-time activity feeds, and verification counts. The status of an issue is always clear at first glance.
*   **Civic Empathy (Shared Responsibility):** Design patterns should highlight community contributions. Volunteers are celebrated as neighborhood heroes, and local progress dashboards turn public maintenance into a shared, positive game.
*   **Universal Accessibility:** The interface must remain usable by citizens of all age groups, motor skills, and vision levels, ensuring everyone has a voice in community improvement.

---

## 3. Information Architecture

```
                                  ┌──────────────┐
                                  │ Landing Page │
                                  └──────┬───────┘
                                         │
                        ┌────────────────┴────────────────┐
                        ▼                                 ▼
                 ┌──────────────┐                  ┌──────────────┐
                 │ Auth Gate    │                  │ Public Map   │
                 └──────┬───────┘                  └──────────────┘
                        │
         ┌──────────────┼──────────────┬──────────────┐
         ▼              ▼              ▼              ▼
  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
  │ Citizen    │ │ Community  │ │ Verification │ │ Analytics  │
  │ Dashboard  │ │    Feed    │ │   Queue    │ │ Dashboard  │
  └─────┬──────┘ └─────┬──────┘ └────────────┘ └────────────┘
        │              │
        ▼              ▼
  ┌────────────┐ ┌────────────┐
  │ Issue Form │ │Ticket Detail│
  └────────────┘ └────────────┘
```

---

## 4. Navigation Structure

The platform uses a **Dual Navigation Structure** optimized for mobile and desktop viewports:

*   **Mobile-First Bottom Navigation Bar (Primary):**
    1.  **Home (Dashboard):** Quick actions, user metrics, and local highlights.
    2.  **Explore (Map View):** Full-screen spatial coordinate map of active complaints.
    3.  **Report (Floating Action Button - FAB):** Prominent central trigger to launch camera ingestion.
    4.  **Feed (Community):** Chronological activity stream of local issues, updates, and verify requests.
    5.  **Profile (Rewards/Badges):** Personal status hub, badges drawer, and history logs.
*   **Desktop Navigation (Header Sidebar):**
    *   Left side: Fixed collapsible panel displaying details, maps, and database analytics.
    *   Top right: System notifications tray, user profile dropdown, and global region selector.

---

## 5. Complete Screen Breakdown

### 5.1 Landing Page
*   **Purpose:** Introduce CivicAI's value proposition, display live resolution metrics, and guide users to launch the web app or connect via WhatsApp.
*   **Layout & Key Components:**
    *   *Hero Section:* Large typography: "Fix Your Neighborhood, One Tap at a Time" alongside a call-to-action button to report via WhatsApp.
    *   *Real-time Impact Counters:* Big numbers tracking issues resolved, average resolution speed, and active community volunteers.
    *   *Interactive Demo Mockup:* Floating glassmorphic cards showing a simulated visual triage workflow.

### 5.2 Authentication
*   **Purpose:** Simple sign-in gate.
*   **Layout & Key Components:**
    *   *OTP Phone Interface:* Input box for phone numbers with auto-SMS verification to support low-friction mobile access.
    *   *Social Authentication:* Large, accessible buttons for Google and Apple Single Sign-On (SSO).
    *   *Volunteers & Contractor SAML Portal:* Compact secondary link leading to municipal staff authentication.

### 5.3 Citizen Dashboard
*   **Purpose:** General home screen summarizing local issues, user contributions, and recent neighborhood activity.
*   **Layout & Key Components:**
    *   *User Reputation Hero Card:* Soft teal gradient box displaying current rank, total points, and a progress bar to the next civic level.
    *   *Urgent Action Carousel:* Scrollable deck of nearby unverified reports prompting the user: *"Is this streetlight on 5th Ave still broken?"*.
    *   *My Open Issues list:* Compact state-tracker cards indicating the status of the user's personal reports.

### 5.4 Report Issue Screen (Camera Ingest)
*   **Purpose:** Fast, 3-step reporting workflow.
*   **Layout & Key Components:**
    *   *Step 1: Capture Media:* Fullscreen camera preview with a large central capture button. Supports photo and 10-second video capture.
    *   *Step 2: Location Confirmation:* Mini interactive Mapbox view auto-centered on current GPS coordinates. Includes a manual pin drag tool and address geocoding field.
    *   *Step 3: Description & Voice Notes:* Text input field with an alternative floating microphone button for voice memo reporting.

### 5.5 AI Analysis Result Screen (Dynamic Triage)
*   **Purpose:** Displays real-time classification results generated by the Triage Agent, giving users immediate feedback.
*   **Layout & Key Components:**
    *   *Visual Confidence Card:* Displays the uploaded photo overlaid with detected bounding boxes (e.g., identifying a pothole or a pile of waste).
    *   *AI Analysis Pills:* Automatic badges indicating the detected category (e.g., `Roadway Damage`) and severity level (e.g., `Severity: 3/5`).
    *   *Confirm/Edit Fields:* Allows the user to verify the AI's classification or suggest a correction before submission.

### 5.6 Community Feed
*   **Purpose:** Social feed displaying active issues, comments, and resolutions within a 2 km radius.
*   **Layout & Key Components:**
    *   *Search & Category Filter Tray:* Horizontally scrollable capsule filter list (All, Potholes, Water, Waste, Lights).
    *   *Issue Cards:* visual snippets showing thumbnails, status tags (e.g., `Awaiting Votes`), user comments, and upvote counters.

### 5.7 Issue Details Screen
*   **Purpose:** Detailed diagnostic view of an issue, serving as the system of record.
*   **Layout & Key Components:**
    *   *Split-Screen Split Layout:* Top half features a status timeline and an interactive map showing the exact pin location. The bottom half contains the reported photo, categorization details, and the estimated priority index.
    *   *Public SLA Timer:* A live countdown indicating the time remaining under the municipal SLA contract.
    *   *Conversational Comments Section:* Allows volunteers and municipal workers to chat directly, coordinate fixes, and post update photos.

### 5.8 Verification Screen
*   **Purpose:** Dedicated dashboard for community volunteers to review, audit, and upvote reports.
*   **Layout & Key Components:**
    *   *Audit Comparison Carousel:* Displays side-by-side matches of similar reports to help volunteers identify duplicates.
    *   *Verification Slider:* A slider or interactive selector enabling volunteers to vote: `Confirm Issue`, `Mark as Spam`, or `Mark as Already Fixed`.

### 5.9 Map View
*   **Purpose:** Visual visualization of all civic complaints across the city.
*   **Layout & Key Components:**
    *   *Fullscreen Map:* Rendered using Google Maps or Mapbox, populated with custom markers styled to indicate status and category.
    *   *Map Drawer:* Swiping up on a marker opens a detail card showing thumbnail images and status info.

### 5.10 Analytics Dashboard
*   **Purpose:** Public and administrative portal visualizing systemic neighborhood trends.
*   **Layout & Key Components:**
    *   *Key Metric Cards:* Columns tracking resolution speeds and contractor performance scores.
    *   *Spatial Heatmap:* Interactive overlay mapping issue densities across city wards.
    *   *Department Performance Chart:* Bar charts comparing average resolution times across agencies (e.g., Potholes vs. Sanitation).

### 5.11 Profile Screen
*   **Purpose:** User account settings, history logs, and notifications preferences.
*   **Layout & Key Components:**
    *   *User Header:* Displays user avatar, name, and total contribution points.
    *   *Activity Logs:* Accordion list displaying past reported and verified issues.
    *   *System Settings:* Toggle selectors for push notifications, location permissions, and language preferences.

### 5.12 Rewards & Badges Screen
*   **Purpose:** Displays gamification progress, unlocked achievement badges, and civic rewards options.
*   **Layout & Key Components:**
    *   *Badges Grid:* Grayscale icons that light up in full color once unlocked (e.g., 'First Responder', 'Pothole Patrol').
    *   *Redemption Center:* Cards showing discounts on public transit or utility bills that users can purchase with earned points.

### 5.13 Notifications Center
*   **Purpose:** Centralized history of system updates, verification alerts, and badge announcements.
*   **Layout & Key Components:**
    *   *Grouped Notification Feed:* Grouped by time (Today, Yesterday, Earlier) with icons representing alert types (e.g., green checkmark for resolved issues).

---

## 6. User Journeys

### 6.1 First-Time User Ingestion Flow
```
User scans QR code on street sign or lands on site
  └─► App displays zero-friction Landing Page
       └─► User clicks "Report an Issue"
            └─► One-tap OTP Phone Auth Gate (Seamless registration)
                 └─► Launcher requests Camera and GPS permissions
                      └─► Opens Report screen, ready to capture
```

### 6.2 Issue Reporting Flow
```
User captures defect photo
  └─► GPS coordinates auto-polled in background
       └─► Visual Triage Agent classifies image & maps coordinates
            └─► User reviews category recommendation and clicks "Confirm"
                 └─► Ticket is created in background (Pending state)
                      └─► Real-time map updates instantly
```

### 6.3 Verification Flow
```
Volunteer opens Dashboard verification carousel
  └─► AI highlights issue within 100m of volunteer's route
       └─► Volunteer taps map pin, walks to the location, and inspects the site
            └─► Taps "Confirm Active" slider on the verification screen
                 └─► Verification status increments; points credited to volunteer
```

---

## 7. Visual Design System

```
┌────────────────────────────────────────────────────────┐
│                   VISUAL DESIGN PALETTE                │
│                                                        │
│  Primary (Teal):    #0F9D58 (Trust, Vitality)          │
│  Secondary (Navy):  #1A2B4C (Authority, Safety)        │
│  Accent (Amber):    #F4B400 (Warning, Priority)        │
│  Neutral Dark:      #202124 (Charcoal Body Text)       │
│  Neutral Light:     #F8F9FA (Off-White Background)     │
└────────────────────────────────────────────────────────┘
```

### Colors
*   **Primary (Teal):** `#0F9D58` (RGB: 15, 157, 88) – Promotes trust, vitality, and resolution.
*   **Secondary (Navy):** `#1A2B4C` (RGB: 26, 43, 76) – Used for headers, buttons, and layouts to project authority.
*   **Accent (Amber/Orange):** `#F4B400` (RGB: 244, 180, 0) – Highlight color for alerts, warnings, and priority indexes.
*   **Neutral Dark:** `#202124` – Primary text and interface elements.
*   **Neutral Light:** `#F8F9FA` – Screen backgrounds.
*   **Semantic Colors:**
    *   *Success:* `#0F9D58` (Green)
    *   *Warning:* `#F4B400` (Amber)
    *   *Danger:* `#DB4437` (Red)

### Typography
*   **Primary Font Family:** **Outfit** (Google Fonts) – Used for headings and landing titles (modern, clean, and friendly).
*   **Secondary Font Family:** **Inter** (Google Fonts) – Used for body text, lists, and form fields (optimized for legibility on small screens).
*   **Scale Hierarchy:**
    *   *H1 (Hero headings):* 32px / line-height: 40px (Bold)
    *   *H2 (Titles/Headers):* 24px / line-height: 30px (Semi-Bold)
    *   *H3 (Card titles):* 18px / line-height: 24px (Medium)
    *   *Body Large:* 16px / line-height: 22px (Regular)
    *   *Body Small/Caption:* 12px / line-height: 16px (Regular)

### Spacing
*   System built on an **8pt Grid** system (`8px`, `16px`, `24px`, `32px`, `48px`, `64px`) to ensure clean alignment across various screens.

### Design Elements & Components
*   **Cards:** Curved layouts (`border-radius: 16px`), using soft shadows (`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05)`) on white backgrounds to make card boundaries distinct.
*   **Buttons:**
    *   *Primary:* Filled Navy or Teal with sharp contrasts, incorporating rounded borders (`border-radius: 8px`).
    *   *Secondary:* Outlined design with clear border paths.
    *   *FAB (Floating Action Button):* Large, circular (`56px`), colored Teal with an icon, designed to sit centered at the bottom of the screen.
*   **Forms:** Clean input fields with border outlines that transition to Teal when active, accompanied by floating text labels.
*   **Badges:** Small capsules with soft, muted background fills and dark text (e.g., a light yellow background with dark gold text indicating a warning).

---

## 8. Mobile Experience

CivicAI is designed **mobile-first**, recognizing that most reports are made on-the-go. The interface scales cleanly to desktop viewports while prioritizing mobile ergonomics:
*   **Single-Hand Reach Zone:** The central reporting button and primary filters are placed at the bottom of the mobile screen for easy, single-handed access.
*   **Tap Target Safety:** All interactive buttons and selectors have a minimum tap target size of **48x48px** with adequate padding to prevent accidental mis-taps.

---

## 9. Accessibility Design (WCAG 2.1 AA Compliance)

*   **Color Contrast:** All text elements maintain a minimum contrast ratio of **4.5:1** against their background colors.
*   **Screen Reader Optimization:** All icons and visual cards include rich descriptive text (ARIA-labels), ensuring screen readers read content clearly.
*   **Keyboard Navigation:** Interactive elements include visible tab outlines, allowing users without touchscreens to navigate using a keyboard.
*   **Dynamic Font Scaling:** Headings and text components scale fluidly based on the user's system text size settings.

---

## 10. Gamification Experience

CivicAI rewards active participation to keep the community engaged:
*   **Reputation Level System:** Users level up as they report and verify issues, moving from `Neighborhood Watch` to `Community Hero` to `Civic Guardian`.
*   **Streaks & Achievements:** Weekly streaks (e.g., reporting or verifying 3 weeks in a row) reward users with bonus points, and unlocking badges gives public recognition.
*   **Point Redemption Integration:** Point balances can be redeemed for local city rewards, such as discounts on public transit or utility credits, encouraging long-term user retention.

---

## 11. Trust & Transparency Features

*   **Public Verification Timeline:** Displays the name/badge of the community volunteer who verified a ticket, reinforcing credibility.
*   **Municipal Route Confirmation:** Once a ticket is dispatched to local authorities, a confirmation stamp (e.g., `Sent to Public Works Department: Ward 4 Ticket #2041`) is displayed on the card.
*   **Visual Proof Carousel:** The issue card allows users to swipe between the original photo and the resolution photo, providing clear visual evidence of work completed.

---

## 12. State Designs

### 12.1 Empty States
*   **When:** A user opens the map or dashboard in an area with no active complaints.
*   **Design Pattern:** A clean illustration of a green, tidy street, paired with a welcoming message: *"All clear! No issues reported nearby. Tap below if you see something that needs attention."*

### 12.2 Loading States
*   **When:** The app is fetching maps data, parsing visual media, or querying database files.
*   **Design Pattern:** Utilizes smooth shimmer skeletons that mirror the layout of upcoming card structures, paired with a progress bar when uploading media.

### 12.3 Error States
*   **When:** Ingestion fails due to GPS drops, model timeouts, or connection failures.
*   **Design Pattern:** An alert card with clear, actionable text explaining what went wrong and how to fix it: *"Upload Failed. Check your connection or try again."*

---

## 13. Delightful Microinteractions

*   **Shutter Pulse Action:** The central reporting button pulses gently when the app detects an unverified issue nearby, drawing user attention.
*   **Vote Counter Animation:** The upvote button scales up briefly when tapped, and the numerical counter slides upward with a smooth transition.
*   **Level-Up Alert:** When a user hits a reputation milestone, a full-screen animation displays their new rank with celebrating particles, making achievements feel rewarding.

---

## 14. Judge-Winning UX Enhancements

> [!TIP]
> **1. The WhatsApp Sandbox Simulator**
> Include a visual interactive simulation of the WhatsApp interface directly on the web app's landing page, allowing judges to test the conversational flow with instant responses.

> [!IMPORTANT]
> **2. Offline-First Queue Tracker**
> When a user has poor connectivity on the road, the app caches the media and GPS pin offline. The bottom navigation bar displays a subtle queue indicator: `1 report queued for upload (Waiting for connection)`, showing practical reliability.

> [!NOTE]
> **3. VLM Visual Verification Audit Carousel**
> Under the contractor's resolved tab, design a split visual slider that allows the inspector to drag a partition between the "Before" and "After" photos, showing how the VLM verifies the repair.
