# 1. EduPath – EdTech UX Case Study

> **8-Week UI/UX Design Internship Project**  
> **Domain:** Online Education / EdTech (Bangalore, India)  
> **Deliverable Policy:** `README.md` is the **sole Markdown documentation file** in this repository. The working React + Vite application demonstrates the designed experience and **does not replace** the separate mandatory Figma Design File and Clickable Prototype.  
> **Evidence Policy:** No fabricated interviews, survey responses, participant quotes, usability test timings, SUS scores, or external Figma URLs. Every unverified or manual-evidence item is explicitly marked **`[Pending]`**.

---

## 2. Project Overview

**EduPath** is a fictional Bangalore-based online upskilling academy offering live mentor-led weekend cohorts and self-paced courses for Indian students, fresh graduates, and working professionals. Analytics and internal coordinator feedback indicate high task abandonment on both sides of the portal: learners drop off while searching, comparing fees/syllabi, and completing enrolment, while course coordinators struggle with fragmented course publishing and manual payment verification.

---

## 3. Abstract

This case study documents an end-to-end UX research, product architecture, design system, accessibility, and interactive prototyping workflow for EduPath. Secondary usability audits (Nielsen's 10 Heuristics on Coursera and a 12-dimension Coursera vs. Udemy benchmark) surfaced severe friction around `"Enroll for Free"` trial gates, overlapping product tiers, perpetual flash-sale timers, and hidden total fees. To address these gaps, EduPath introduces standardised 5-signal course cards, multi-faceted filtering (Mode, Level, Duration, INR Budget, Language), side-by-side Course Comparison, upfront GST-inclusive pricing with No-Cost EMI, a validated 2-step checkout with error recovery, and a unified Coordinator Portal. All 17 Student and Coordinator screens are specified for Desktop (`1440px`) and Mobile (`375px`), paired with Low-Vision AAA overrides, natural Hindi localisation (`Course Listing` & `Course Details / Enrolment`), and a verified React + Vite interactive prototype (`5/5` integration tests passing, `0` ESLint errors). Primary user research, Figma authoring, and moderated Round 1/Round 2 usability testing remain pending real-world execution.

---

## 4. Introduction

Online upskilling in India serves diverse learners balancing full-time jobs, college schedules, mobile-first browsing, and budget constraints. When learners cannot immediately tell whether a program is a live weekend cohort or pre-recorded video—or cannot view the total INR fee including 18% GST without filling out a lead form—trust breaks down early. Simultaneously, academic coordinators managing multiple concurrent batches need structured publishing guards and clean enrolment queues so learners receive timely confirmations.

---

## 5. Problem Statement

1. **Learner Discovery & Evaluation:** Prospective upskilling learners in India need a fast, transparent way to search, filter, and compare courses with clear schedule modes, weekly syllabi, and GST-inclusive INR fees upfront, because cluttered listings and hidden pricing force multi-tab comparison or early abandonment.
2. **Learner Enrolment:** Motivated learners need a low-friction 2-step checkout with inline validation and instant confirmation, because premature sign-up walls, repetitive fields, and late fee surprises cause checkout drop-offs.
3. **Course Coordinator Operations:** Course coordinators need a unified, error-resistant portal to publish validated batches, verify student payments, and send announcements, because disconnected forms and spreadsheets cause listing errors and delayed learner communication.

---

## 6. Project Objectives

1. Make course discovery faster with structured cards and track categories.
2. Improve course search and multi-faceted filtering (Mode, Level, Duration, Budget ₹, Language) plus sorting.
3. Present course syllabi, prerequisites, mentor bios, and outcomes clearly.
4. Simplify enrolment into a 2-step progressive flow with real-time validation.
5. Eliminate late fee surprises via upfront `Base Fee + 18% GST = Total ₹` and EMI clarity.
6. Streamline coordinator course CRUD, enrolment verification, and batch notifications.
7. Build trust through transparent refund policies (7-day full refund) and instant booking confirmation.
8. Deliver consistent responsive layouts (`375px` to `1440px`), Low-Vision AAA mode, and Hindi localisation.

---

## 7. Target Audience

- **Primary User — Student / Learner:** College students, recent graduates, and working professionals in India seeking practical weekend cohorts or self-paced upskilling.
- **Secondary User — Course Coordinator:** Academy program managers responsible for creating/editing courses, tracking seat capacities, verifying payments, and notifying cohorts.

---

## 8. Scope

- **In Scope:** Secondary UX audits (Heuristic + 2 Competitors), primary research instruments, 6-theme/8-theme synthesis framework, 2 provisional personas & current-state journey maps, HMWs & 2×2 prioritisation, full IA (Student + Coordinator), 9 user flows, desktop/mobile wireframe blueprints, Design System tokens & 19 component/state specs, Figma implementation guide, working React + Vite + Lucide prototype with `localStorage`, Low-Vision AAA mode, Hindi localisation for 2 core screens, moderated Round 1 & Round 2 usability/SUS templates, and software QA report.
- **Out of Scope / External Dependencies:** Live video classroom streaming, real payment gateway processing, and backend database hosting (simulated cleanly via `localStorage` and realistic sample Bangalore academy data).

---

## 9. Tools and Technologies

| Tool / Technology | Role in Project |
|-------------------|-----------------|
| **Figma** | Mandatory primary UI/UX design file & clickable prototype *(authored separately in your Figma account)* |
| **React.js 18 + Vite 5** | Supplementary working interactive prototype |
| **HTML5, CSS3 & CSS Custom Properties** | Semantic markup, `4px` spacing tokens, Low-Vision & Devanagari rules |
| **JavaScript (ES2022) & `localStorage`** | Client-side state, filters, validation, and data persistence |
| **Lucide React (`lucide-react`)** | Consistent `1.75px` vector iconography across Student & Coordinator portals |
| **ESLint + Vitest + React Testing Library** | Static code analysis and automated functional/integration testing |

---

## 10. UX Research Methodology

The research plan combines **secondary usability evaluation** (Nielsen's 10 Heuristics + Coursera vs. Udemy benchmark) with **primary qualitative/quantitative data collection** (target: ≥5 real user interviews OR ≥30 real survey responses), followed by affinity clustering and persona/journey validation.

---

## 11. Heuristic Evaluation

**Platform Audited:** Coursera (`https://www.coursera.org`) — Discovery & Enrolment Flow  
**Basis & Limitations:** Findings reflect documented Coursera India pricing mechanics, catalog taxonomy, and `"Enroll for Free"` modal behaviour. Account-specific A/B variants and live mobile latency require direct browser screenshots (`[Verify with live screenshot]`).

| # | Heuristic | Observation | Usability Problem | User Impact | Severity (0–4) | Recommended Improvement for EduPath |
|---|-----------|-------------|-------------------|-------------|----------------|-------------------------------------|
| 1 | **Visibility of System Status** | `"Enroll for Free"` opens a modal defaulting to a 7-day Coursera Plus trial (₹2,099/mo or ₹6,999–₹13,999/yr) or subscription. | CTA implies free access while defaulting to a timed paid trial. | Breaks trust and surprises learners at checkout. | **3 (Major)** | Label paid cohorts explicitly (`Enrol Now – ₹14,999`) with a 2-step checkout stepper. |
| 2 | **Match Between System & Real World** | Offerings split across *Courses*, *Guided Projects*, *Specializations*, *Professional Certificates*, *Audit*. | Overlapping internal taxonomy confuses beginners. | Learners unsure if an item is 1 course or a 6-month bundle. | **3 (Major)** | Use plain Indian learner labels (`Live Cohort`, `Self-Paced`, `8 Weeks`). |
| 3 | **User Control and Freedom** | Entire Specializations cannot be audited together; learners must exit and locate individual component courses. | Hidden free audit links and multi-step detours. | High frustration and premature abandonment. | **3 (Major)** | Allow full syllabus & fee inspection with zero login gate; include 1-click `Clear All`. |
| 4 | **Consistency and Standards** | Identical `"Enroll for Free"` buttons lead to different billing models across items. | Unpredictable downstream CTA behaviour. | Users hesitate to click primary actions. | **3 (Major)** | Enforce one Design System CTA rule displaying exact INR fee upfront. |
| 5 | **Error Prevention** | 7-day trial requires upfront payment mandate; annual refunds revoke earned certificates. | Risk of unintended auto-renewal charges. | Anxiety before previewing course content. | **2 (Minor)** | Validate inputs inline (10-digit Indian phone) and require zero card mandate to preview syllabus. |
| 6 | **Recognition Rather Than Recall** | Active search filters stay visible, but bundle-vs-single pricing must be recalled across modals. | Context loss across modal transitions. | Extra tab-switching to compare prices. | **2 (Minor)** | Pin sticky Order Summary card across Enrolment + add Wishlist & Course Compare. |
| 7 | **Flexibility and Efficiency of Use** | Broad keyword searches prioritise multi-month Professional Certificates over short courses. | Extra manual filtering needed to isolate single courses. | Slows down learners seeking targeted skills. | **2 (Minor)** | Provide quick intent pills (`Weekend Live`, `Under ₹15,000`, `Beginner`, `Hindi`). |
| 8 | **Aesthetic and Minimalist Design** | Coursera Plus upsell banners compete with core syllabus and pricing details. | Promotional density distracts from decision metadata. | Harder to scan schedule and fees quickly. | **2 (Minor)** | Cap cards to 5 high-signal items and use collapsible syllabus accordions. |
| 9 | **Help Recognise, Diagnose & Recover from Errors** | Switching out of an unintended trial modal to find Audit or Financial Aid takes multiple steps. | Recovery paths are visually understated. | Users assume free access doesn't exist and leave. | **2 (Minor)** | Design explicit 0-result recovery states and payment-failure retry alerts preserving form data. |
| 10 | **Help and Documentation** | Refund window (14 days) and Financial Aid sit in secondary links/support pages. | Critical refund/EMI answers aren't visible at decision time. | Uncertainty pauses purchase completion. | **2 (Minor)** | Place `7-Day Full Refund Policy` & EMI eligibility directly inside the sticky fee card. |

---

## 12. Competitor Analysis

| Dimension | Coursera | Udemy | Opportunity for EduPath |
|-----------|----------|-------|-------------------------|
| **Homepage Design** | Institutional partner logos, role goals, Coursera Plus pitch. | Flash-sale banners, trending tabs, heavy discount badges. | Calm, credible hero search + upcoming cohorts without countdown gimmicks. |
| **Navigation Structure** | `Explore` mega-menu, Search, Degrees, Enterprise. | Category hover menus, Search, Wishlist, Cart. | Focused Student nav (`Home`, `Courses`, `Categories`, `Compare`, `Dashboard`) + Coordinator switch. |
| **Course Discovery** | Career-track led; buries standalone courses under Certificates. | Micro-skill led; high volume with duplicate/clickbait titles. | Curated Bangalore tracks clearly separating `Live Cohort` vs. `Self-Paced`. |
| **Search Functionality** | Indexes courses, projects, certificates, degrees. | Keyword-rich tool search; prone to keyword stuffing. | Clean keyword + bilingual (`EN/HI`) title matching with 0-result recovery. |
| **Filtering Options** | Subject, Level, Language, Product, Partner (weak price filter). | Topic, Rating, Video Duration, Level, Price, Subtitles. | Tailor to Indian buyers: Mode, Level, Duration, INR Budget, Language. |
| **Course Details** | Uniform syllabus, partner credibility; hidden trial cost until click. | Sticky video preview, bulleted outcomes, lecture list, timer. | Combine Coursera syllabus clarity + Udemy outcomes + transparent GST breakdown. |
| **Pricing Transparency** | Localised INR subscription (~₹2,099/mo); multi-tier ambiguity. | Inflated anchor prices + perpetual "85% off" timers. | Upfront `Base Fee + 18% GST = Total ₹` and No-Cost EMI with zero artificial timers. |
| **Enrolment Experience** | `"Enroll for Free"` modal gate + card mandate for 7-day trial. | 50-item cart + coupon stacking → express checkout. | Direct 2-step checkout (`Details → Payment`) without a cart detour. |
| **User Dashboard** | Structured weekly deadlines (can cause reset-deadline friction). | Self-paced video player + Saved for Later. | Clear active/upcoming cohort status + orientation schedule. |
| **Mobile Responsiveness** | Responsive web + native apps; modal-heavy checkout. | Responsive web + bottom Buy bar; cramped discount badges. | `375px` filter drawer, `44px+` touch targets, sticky bottom `Enrol` bar. |
| **Advantages** | Academic prestige, Financial Aid, uniform quality. | Fast checkout, lifetime access, 30-day refund badge. | Merge institutional trust with fast single-cohort checkout. |
| **Disadvantages** | Trial dark patterns, tier jargon, rigid weekly prompts. | Discount fatigue, uneven course quality. | Curated quality + honest pricing + integrated Coordinator Portal. |

---

## 13. User Interview Questions

> **Requirement:** Collect **≥5 real moderated interviews** (3–4 Learners + 1–2 Coordinators) OR **≥30 real survey responses**.  
> **Hypothetical Assumptions (To Validate):** Learners abandon due to hidden GST/fees, unclear live vs. recorded format, and long sign-up walls; coordinators struggle with manual payment reconciliation.

- **Learner Questions (12):**
  1. Walk me through the last online course you looked into or joined.
  2. Where did you start searching, and why?
  3. On a listing page, what 3 details do you scan before clicking a course?
  4. When did you feel stuck or overwhelmed searching/filtering courses?
  5. What difficulties have you faced comparing two or more courses?
  6. Once on a Course Details page, what information felt unclear or missing?
  7. Have you ever been surprised by pricing, GST, or forced subscriptions?
  8. At what point do you expect to see the total fee and refund policy?
  9. Describe a time you started enrolling and abandoned mid-way.
  10. What makes you trust a newer Indian upskilling academy enough to pay?
  11. Do you prefer mobile or desktop for browsing vs. paying, and why?
  12. If you could fix one frustrating part of course portals, what would it be?
- **Coordinator Questions (8):**
  1. Walk through your workflow launching a new course or cohort.
  2. Which course-creation step takes longest or causes live errors?
  3. How do you verify incoming student payments and enrolment forms?
  4. How do you manage seat limits and waitlists?
  5. What post-enrolment questions do students ask most often?
  6. Where do you still rely on manual spreadsheets or WhatsApp?
  7. Describe a time a live listing mistake happened and how you fixed it.
  8. Which single coordinator screen would save you the most time if redesigned?

### Actual Collected Interview Log (`[PENDING REAL INTERVIEWS]`)

| Participant ID | Role & Device | Key Observations & Pain Points | Verbatim Quote |
|----------------|---------------|--------------------------------|----------------|
| `P1` | `[Pending]` | `[Enter real notes]` | `"[Pending]"` |
| `P2` | `[Pending]` | `[Enter real notes]` | `"[Pending]"` |
| `P3` | `[Pending]` | `[Enter real notes]` | `"[Pending]"` |
| `P4` | `[Pending]` | `[Enter real notes]` | `"[Pending]"` |
| `P5` | `[Pending]` | `[Enter real notes]` | `"[Pending]"` |

---

## 14. Survey Questions (Google Forms–Ready)

1. **Role** (`Multiple choice` — Student / Professional 0–3 yrs / Professional 3+ yrs / Course Coordinator [branches to Q13–Q15])
2. **Primary Device** (`Multiple choice` — Mobile only / Mobile browse + Laptop enrol / Desktop only / Tablet)
3. **Course Search Frequency (12 mos)** (`Multiple choice`)
4. **Discovery Channels** (`Checkboxes`, max 3)
5. **Most Important Filters** (`Checkboxes`, max 3 — Price/EMI, Mode, Level, Duration/Timings, Ratings, Language)
6. **Difficulty Finding Suitable Courses** (`Linear scale` 1–5)
7. **Most Unclear Course Details** (`Checkboxes` — Live vs. recorded, Syllabus, Prerequisites, Start date, Total fee + GST, Refund policy)
8. **Expected Timing for Total Fee Visibility** (`Multiple choice`)
9. **Ever Abandoned Enrolment?** (`Multiple choice` — Yes / No / Not sure)
10. **Top Abandonment Causes** (`Checkboxes`)
11. **Top 3 Trust Signals** (`Checkboxes`, max 3)
12. **Open Suggestion for Improvement** (`Paragraph`)
13. *(Coordinators)* **Biggest Course/Batch Management Friction** (`Checkboxes`)
14. *(Coordinators)* **Current Post-Payment Tracking Method** (`Multiple choice`)
15. *(Coordinators)* **Top Desired Dashboard Improvement** (`Paragraph`)

---

## 15. Actual Research Findings

> **Status:** **`[PENDING REAL PARTICIPANT DATA]`** — Zero real interviews (`0/5`) and zero survey responses (`0/30`) have been collected yet. Update below once collected:

- **Main Observations:** `[Pending real data]`
- **Common Frustrations:** `[Pending real data]`
- **User Expectations & Needs:** `[Pending real data]`
- **Behaviour Patterns:** `[Pending real data]`
- **Repeated Problems & Priority Pain Points:** `[Pending real data]`
- **Validated Research Insights:** `[Pending real data]`

---

## 16. Affinity Map

```mermaid
mindmap
  root((EduPath Affinity Map — Template Ready))
    Course Discovery
      Search accuracy
      Mode & duration filters
    Navigation
      Clear Student vs Coordinator portals
      Mobile hamburger & filter drawer
    Course Information
      Weekly syllabus accordions
      Prerequisites & batch timings
    Pricing
      Upfront Base + 18% GST
      No-Cost EMI & refund clarity
    Trust
      Practitioner mentor bios
      Instant receipt & Booking ID
    Enrolment
      No pre-browsing login gate
      2-step form + error recovery
    Communication
      Student notification inbox
      Coordinator broadcast log
    Course Management
      Validated Add/Edit Course form
      Pending -> Verified queue
```

---

## 17. Persona 1 – Student / Learner `[PROVISIONAL]`

- **Name:** Aarav Kulkarni | **Age:** 23 | **Occupation:** Junior QA Analyst (Bangalore, 1 yr exp)
- **Background:** Works weekdays, commutes 60–90 minutes, wants to transition into Product Analytics via a weekend cohort.
- **Goals:** Shortlist beginner-friendly weekend cohorts under ₹20,000; verify syllabus, projects, and total fee; enrol in <3 minutes.
- **Motivations:** Career transition, hands-on portfolio projects, accountable mentor feedback.
- **Needs:** Clear `Live Cohort` vs `Self-Paced` tags, transparent INR + GST + EMI breakdown, mobile-to-desktop Wishlist/Compare.
- **Frustrations:** Lead forms hiding fees, vague syllabi, long multi-page checkout forms that lose data on errors.
- **Behaviour & Tech:** Browses on Android (`375px`), compares 2–3 tabs, pays on laptop via UPI.
- **Expectations:** Honest pricing upfront, instant confirmation receipt, clear Day-1 steps.
- **Quote *(Provisional)*:** *"Show me when classes happen, what I'll build, and the exact total fee before asking me to sign up."*

---

## 18. Persona 2 – Course Coordinator `[PROVISIONAL]`

- **Name:** Meera Nair | **Age:** 29 | **Occupation:** Senior Program & Course Coordinator (Bangalore)
- **Background:** Manages 8–12 active cohorts across Data, UX, Dev, and Cloud tracks.
- **Goals:** Publish accurate course listings in <5 minutes; verify pending UPI/EMI enrolments quickly; notify batches reliably.
- **Motivations:** Zero live listing errors, high batch fill rates, fewer repetitive student support tickets.
- **Needs:** Validated Add/Edit form with auto-GST, Draft/Publish states, filterable Enrolments queue, broadcast log.
- **Frustrations:** Reconciling spreadsheets with payments, accidental incomplete course publishing, manual reminder messages.
- **Behaviour & Tech:** Desktop (`1440px`), filters by `Pending`, reviews payment ref IDs rapidly.
- **Expectations:** One unified workspace where approving a student automatically logs a notification.
- **Quote *(Provisional)*:** *"Give me one clean queue to publish accurate batches and verify student payments without spreadsheet chaos."*

---

## 19. Current-State Journey Maps `[PROVISIONAL]`

```mermaid
journey
    title Learner Current-State Experience (Hypothesised / Provisional)
    section Discovery
      Lands on cluttered homepage: 3: Learner
      Struggles with mixed formats & filters: 2: Learner
    section Evaluation
      Hunts for syllabus & total GST fee: 2: Learner
    section Enrolment
      Hits forced registration & long form: 1: Learner
      Abandons at late GST surprise: 1: Learner
```

| Role | Stage | Actions | Thoughts | Emotion | Pain Points & Drop-off | Opportunities |
|------|-------|---------|----------|---------|------------------------|---------------|
| **Learner** | Discovery → Evaluation → Enrolment | Searches topic, opens tabs, hits registration gate, checks final price | *"Is this live? Why is GST added at the very end?"* | Curious → Doubtful → Abandoned | **Peak Drop-off:** Forced early sign-up + hidden fees | Faceted filters, 5-signal cards, upfront GST, 2-step checkout |
| **Coordinator** | Setup → Publish → Verify → Notify | Edits scattered tabs, checks live site, reconciles sheet, emails learners | *"Did GST calculate right? Which payments are still pending?"* | Focused → Stressed | **Bottleneck:** Manual payment cross-checks & missed notices | Validated Add/Edit form + Enrolment drawer + Auto-Notifications |

---

## 20. Pain Points

1. Ambiguous learning modes (`Live` vs `Self-Paced`) in search results.
2. Lack of Duration, Budget (₹), and Language filters together.
3. No dedicated side-by-side Course Comparison view.
4. Hidden taxes/GST and forced account creation before fee transparency.
5. Long checkout forms without inline validation or payment error recovery.
6. Fragmented coordinator workflows for publishing courses, deleting outdated drafts, and verifying pending payments.

---

## 21. How Might We Statements

1. **HMW-1:** How might we help learners discover and filter suitable courses by mode, budget, duration, and level faster?
2. **HMW-2:** How might we make course details (syllabus, mentor, schedule, outcomes) effortless to scan and compare?
3. **HMW-3:** How might we simplify enrolment and preserve learner input during validation or payment errors?
4. **HMW-4:** How might we guarantee upfront INR + GST + EMI pricing transparency before checkout?
5. **HMW-5:** How might we help coordinators publish error-free courses and verify student enrolments in one unified workflow?
6. **HMW-6:** How might we support low-vision and Hindi-preferring learners without layout breakage?

---

## 22. Idea Prioritisation (2×2 Matrix)

| Quadrant | Selected Ideas | Rationale |
|----------|----------------|-----------|
| **High Impact / Low Effort (Do First)** | Upfront GST-inclusive fee & EMI card; 5-signal Course Card; Faceted filters + sorting; Instant Booking ID confirmation | Directly targets checkout price shock and discovery overload with clean UI structure. |
| **High Impact / High Effort (Strategic)** | 2-step validated Enrolment + error recovery; Side-by-side Course Comparison; Unified Coordinator Portal (CRUD + Enrolment drawer + Notifications); Low-Vision AAA & Hindi localisation | Core differentiators solving two-sided abandonment and internship stretch goals. |
| **Low Impact / Low Effort (Fill-In)** | Quick-intent hero pills; Wishlist bookmark counter; Reset demo data button | Low-cost usability accelerators. |
| **Low Impact / High Effort (Defer)** | Full live video player, AI career chatbot, payment gateway backend | Out of scope for UX prototype. |

---

## 23. Information Architecture

```mermaid
flowchart TD
    Root["EduPath Platform"] --> S["Student Portal"]
    Root --> C["Coordinator Portal"]
    S --> S1["Home / Categories / Search Results"]
    S --> S2["Course Listing / Course Comparison / Wishlist"]
    S --> S3["Course Details -> Enrolment -> Confirmation"]
    S --> S4["Login & Registration / Dashboard / My Courses / Notifications / Profile"]
    C --> C1["Coordinator Dashboard / Coordinator Profile"]
    C --> C2["Course Management -> Add / Edit / Delete Course"]
    C --> C3["Student Enrolments -> Enrolment Details Drawer -> Notifications"]
```

---

## 24. User Flow Diagrams

```mermaid
flowchart LR
    A["1. Home / Categories"] --> B["2. Search & Multi-Filters"]
    B --> C["3. Course Comparison (<=3)"]
    B --> D["4. Course Details & Syllabus"]
    D --> E["5. Enrolment Step 1 (Validated)"]
    E --> F["6. Step 2 Payment + Error Recovery"]
    F --> G["7. Confirmation + Booking ID"]
    H["8. Coordinator Dashboard"] --> I["9. Course CRUD (Add/Edit/Delete)"]
    H --> J["10. Student Enrolments -> Approve & Notify"]
```

---

## 25. Low-Fidelity Wireframes

- **Desktop (`1440px`) Catalog (`WF-S2`):** `64px` Top Bar + `280px` Left Filter Rail + Active Chips/Sort Bar + 2-Column Card Grid + Pagination (or Zero-Result Empty State).
- **Mobile (`375px`) Catalog (`WF-S2M`):** `56px` Hamburger Bar + `[Filter (N)] [Sort]` Row + Modal Filter Sheet + 1-Column Card Stack.
- **Course Details & Enrolment (`WF-S3`–`WF-S5`):** Left Syllabus Accordions/Form + Right Sticky Fee/Order Summary (`Base + 18% GST`) + Mobile Sticky Bottom CTA Bar.
- **Coordinator Portal (`WF-C1`–`WF-C3`):** `240px` Left Sidebar + 4 KPI Cards + Searchable Tables + Slide-Over Enrolment Details Drawer.

---

## 26. Wireframe Evaluation

> **Status:** **`[PENDING QUICK CONCEPT TEST]`** — Conduct a 10–15 min walkthrough with 3–5 users on your grayscale Figma wireframes and log real feedback here before locking Hi-Fi frames.

---

## 27. Design System

- **Colour System:** Primary `#4338CA` (Indigo 600), Primary Hover `#3730A3`, Secondary `#0F766E` (Teal 700), Accent `#D97706` (Amber 600), Canvas `#F8FAFC`, Surface `#FFFFFF`, Text Primary `#0F172A`, Text Secondary `#334155`, Border `#CBD5E1`, Success `#166534` / `#DCFCE7`, Warning `#92400E` / `#FEF3C7`, Error `#991B1B` / `#FEE2E2`.
- **Typography:** `Plus Jakarta Sans` (headings `24px–40px`), `Inter` (`16px` body, `14px` compact/tables, `12px` minimum badges with `tabular-nums`), `Noto Sans Devanagari` (`1.68` line-height for Hindi).
- **4px Spacing & Grid:** `4, 8, 12, 16, 20, 24, 32, 48, 64px`; `12-col` (`1440px`, `24px` gutter), `8-col` (`768px`), `4-col` (`375px`); Radii `6/8/12/16/9999px`.
- **19 Reusable Components & States:** Header, Navigation Bar, Coordinator Sidebar, Buttons (`44px+`), Text/Select/Textarea Inputs, Search Bar, Course Cards, Category Filter Rail/Drawer, Dropdowns, Modal Dialogs, Alerts, Notifications, Status Badges (icon + text), Pagination, Stepper & Progress Bars, Validated Forms, Loading Skeletons, Empty States, Error States.

---

## 28. High-Fidelity Design

All 17 Student and Coordinator views are specified across `1440px` Desktop and `375px` Mobile breakpoints and demonstrated in the interactive React prototype. Build matching Auto Layout frames and Variant components inside your Figma file (`High-Fidelity Screens` page).

---

## 29. Figma File Link

> **Important:** No external Figma file has been created from this workspace. Build the 7 pages (`1. Research`, `2. User Flows`, `3. Low-Fidelity Wireframes`, `4. Design System`, `5. High-Fidelity Screens`, `6. Clickable Prototype`, `7. Accessibility and Hindi`) in your Figma account and paste the real URL below:

- **Figma Design File URL:** `[Pending — Paste your Figma file share URL here]`

---

## 30. Clickable Prototype Link

- **Student & Coordinator Clickable Prototype URL:** `[Pending — Paste your Figma prototype share URL here]`
- **Required Flows to Connect in Figma:**
  - `Home → Course Listing → Search/Filter → Course Details → Enrolment → Confirmation`
  - `Coordinator Dashboard → Course Management → Add/Edit Course → Student Enrolments → Enrolment Details`

---

## 31. Application Features (Implemented in React)

- **Student Portal (All 18 Features):** Homepage, Course Listing, Course Categories, Search Results, Category/Price/Duration/Difficulty filters, 4 Sort options, Course Details with syllabus accordions & waitlist modal, Course Comparison (`≤3` courses side-by-side), Wishlist, 2-step Enrolment with Indian mobile validation & simulated payment failure recovery, Confirmation with Booking ID, Login/Registration, Student Dashboard, My Courses, Profile, Student Notifications.
- **Coordinator Portal (All 11 Features):** Dashboard KPIs & batch alerts, Course Management (status tabs + search), Add Course, Edit Course, Delete Course with confirmation modal, Student Enrolments queue, Search/filter students, Enrolment Details slide-over drawer, Status updates (`Verified`, `Waitlisted`, `Payment Failed`) auto-notifying learners, Notifications composer/log, Coordinator Profile.

---

## 32. React Implementation

- **Architecture:** Modular Vite + React 18 app at repository root (`src/components/Navbar.jsx`, `ui.jsx`, `StudentCatalogViews.jsx`, `StudentPortalViews.jsx`, `CoordinatorViews.jsx`, `src/data/mockCourses.js`, `i18n.js`, `src/utils/storage.js`, `src/styles/tokens.css`, `app.css`).
- **Persistence:** `localStorage` stores courses, enrolments, notifications, wishlist, comparison selection, user account, and accessibility/language preferences (`edupath_*_v1` keys), with a one-click `Reset` option.

---

## 33. Usability Test Plan

- **Sample:** 5 real moderated participants per round (Round 1 on initial prototype; Round 2 on iterated prototype).
- **Metrics:** Task Success Rate (`%`), Time on Task (`sec`), Error Count, Navigation Difficulties, Participant Feedback, and SUS (`0–100`).
- **Internship Targets:** `≥ +25 percentage points` task success improvement and final `SUS ≥ 75 / 100`.

---

## 34. Three Testing Tasks

1. **Task 1 (Course Discovery):** Find a beginner-friendly weekend live Product Analytics course under ₹20,000 using search and filters, and open its Course Details page.
2. **Task 2 (Course Enrolment):** Inspect Week 2 curriculum, verify the GST-inclusive total INR fee, and complete 2-step enrolment via UPI to reach Confirmation.
3. **Task 3 (Coordinator Workflow):** Switch to Coordinator Portal, locate pending student `Rohan Verma` in Student Enrolments, inspect payment reference, and mark `Verified` (`Approve & Notify`).

---

## 35. Participant Results (`[PENDING REAL MODERATED SESSIONS]`)

| Participant | Round | T1 (Status / Time / Err) | T2 (Status / Time / Err) | T3 (Status / Time / Err) | SUS (0–100) |
|-------------|-------|--------------------------|--------------------------|--------------------------|-------------|
| `P1–P5` | Round 1 | `[Pending real tests]` | `[Pending real tests]` | `[Pending real tests]` | `[Pending]` |
| `R2-P1–P5` | Round 2 | `[Pending real tests]` | `[Pending real tests]` | `[Pending real tests]` | `[Pending]` |

---

## 36. Task Success Evaluation

$$\text{Task Success Rate (\%)} = \left(\frac{\text{Successfully Completed Tasks}}{\text{Total Tasks}}\right) \times 100$$

- **Initial Rate (R1):** `[Pending]` | **Final Rate (R2):** `[Pending]`
- **Absolute Percentage-Point Improvement:** `Final % - Initial %` *(Target: `≥ +25 pp` — **Pending Evidence**)*
- **Relative Improvement:** `((Final % - Initial %) / Initial %) × 100` *(Pending Evidence)*

---

## 37. SUS Questionnaire (10 Standard Alternating Items)

1. I think that I would like to use this system frequently. *(+)*
2. I found the system unnecessarily complex. *(-)*
3. I thought the system was easy to use. *(+)*
4. I think that I would need the support of a technical person to be able to use this system. *(-)*
5. I found the various functions in this system were well integrated. *(+)*
6. I thought there was too much inconsistency in this system. *(-)*
7. I would imagine that most people would learn to use this system very quickly. *(+)*
8. I found the system very cumbersome to use. *(-)*
9. I felt very confident using the system. *(+)*
10. I needed to learn a lot of things before I could get going with this system. *(-)*

---

## 38. SUS Calculation

- **Odd Items (1, 3, 5, 7, 9):** `Score = Response - 1`
- **Even Items (2, 4, 6, 8, 10):** `Score = 5 - Response`
- **Final Score:** `SUS = (Sum of 10 Adjusted Scores) × 2.5` (out of `100`)
- **Hypothetical Sample Calculation *(SAMPLE ONLY — NOT ACTUAL DATA)*:** Ratings `[4, 2, 5, 1, 4, 2, 4, 2, 4, 2]` → Adjusted `[3, 3, 4, 4, 3, 3, 3, 3, 3, 3]` → Sum `32 × 2.5 = 80.0 / 100`.
- **Actual Round 1 / Round 2 SUS:** **`[PENDING REAL DATA]`** *(Target `≥ 75` not yet verified)*.

---

## 39. First-Round Testing

`[PENDING REAL ROUND 1 TESTS — Populate after testing 5 real participants on initial Figma/React prototype.]`

---

## 40. Design Iterations

> **Status:** `[PENDING REAL ROUND 1 FEEDBACK]` — Record every design iteration driven by real participant quotes using this format:

- **Original Design → User Observation → Identified Issue → User Feedback → Design Change → Reason for Change → Expected Benefit → Measured Result** `[Complete after Round 1]`

---

## 41. Final-Round Testing

`[PENDING REAL ROUND 2 TESTS — Re-test 5 participants under identical task prompts after applying Round 1 iterations.]`

---

## 42. Accessibility (Low-Vision AAA Mode)

Implemented via `[data-low-vision="true"]` in `src/styles/tokens.css`:
- Body size enlarged to `19px` (`line-height: 1.65`), minimum caption `16px`.
- Pure `#000000` text on `#FFFFFF` canvas (`≥7:1` AAA contrast), `#1E1B4B` primary buttons, and `2px solid #0F172A` borders.
- Dual-ring focus indicator (`2px #FFFFFF` + `5px #D97706` amber outer ring), `50px` button height, and paired icon+text status badges (never colour alone).

---

## 43. Hindi Localisation

Implemented for **Course Listing (कोर्स सूची)** and **Course Details / Enrolment (कोर्स विवरण एवं नामांकन)** via `EN / हिंदी` toggle (`src/data/i18n.js`, `Noto Sans Devanagari`, `1.68` line-height, flexible `white-space: normal` wrapping so matras and buttons never clip).

---

## 44. Before-and-After Comparison

`[PENDING REAL ROUND 1 → ROUND 2 VISUALS — Attach Figma v1 vs. v2 screenshots and measured metric deltas after Round 2 testing.]`

---

## 45. Final Evaluation & Software Quality Assurance Report

### Executed Static Analysis, Functional & Integration Test Report

| Test Case ID | Feature | Test Scenario & Input | Expected Result | Actual Result | Status |
|--------------|---------|-----------------------|-----------------|---------------|--------|
| `TC-01..06` | Home, Nav, Categories, Search, Multi-Filters, Sort | Hero search, Categories click, `'Analytics'` + `Short` + `Advanced` filter, Clear All, Sort `fee-low` | Matching list, 0-result empty state, reset, sorted cheapest first | Verified in Vitest (`app.test.jsx`) | **Pass** |
| `TC-07..08` | Course Details, Compare (≤3), Wishlist, Waitlist Modal & `Esc` | Compare 2 courses, open `/compare`, open Details, toggle Wishlist, open Waitlist modal on full cohort & press `Escape` | Side-by-side table, syllabus opens, Wishlist updates, `Escape` closes modal | Verified in Vitest (`app.test.jsx`) | **Pass** |
| `TC-09..12, 19..20` | Enrolment Validation, Error Recovery, Confirmation, Dashboard, Auth, Notifications, `localStorage` | Invalid phone `12345` → valid `9876543210` → simulated payment fail → retry → Confirm → Dashboard → Mark All Read → Logout/Sign-in | Inline phone error, data preserved on fail, Booking ID persisted in `localStorage`, notifications & auth work | Verified in Vitest (`app.test.jsx`) | **Pass** |
| `TC-13..18` | Coordinator Dashboard, Add/Edit/Delete Course, Enrolment Verify, Notifications, Profile | Empty publish error → Add → Edit → Delete confirm modal → Verify `Rohan Verma` → Send notification → Profile | Validation alert blocks bad publish; CRUD & `Verified` auto-notification work | Verified in Vitest (`app.test.jsx`) | **Pass** |
| `TC-A11Y-HI` | Low-Vision Mode & Hindi Localisation | Toggle Low-Vision + `EN / हिंदी`, open `कोर्स सूची` | `data-low-vision="true"`, `data-lang="hi"`, Hindi heading & titles render | Verified in Vitest (`app.test.jsx`) | **Pass** |

### Issues Found & Fixed During Code & Browser Inspection
1. **Keyboard Accessibility (`ModalDialog` & Enrolment Drawer):** Added `Escape` key listeners to close modals and slide-over drawers cleanly (`src/components/ui.jsx`, `src/components/CoordinatorViews.jsx`).
2. **State Performance (`App.jsx`):** Replaced per-render `loadStored` call with lazy `useState(() => ...)` initializers.
3. **Production Subpath Deployment (`vite.config.js`):** Added `base: './'` so static assets resolve on both root domains and GitHub Pages.
4. **Mobile `375px` Hindi + Low-Vision Overflow (`src/styles/app.css`):** Live headless Chrome QA caught a `7px` horizontal header overflow (`scrollWidth: 382` vs `375px`) when both Hindi and Low-Vision (`19px` body / `16px` badges) were enabled simultaneously. Fixed by tightening mobile header gaps/padding and adding `flex-wrap: wrap` to `.course-card-top`, `.course-price-block`, `.mobile-filter-bar`, and `.compare-tray`; re-tested in Chrome (`scrollWidth: 375 <= 375px`, `offenders: []`).

### QA Summary Metrics (Actual Executed Results)
- **ESLint (`npm run lint`):** **0 errors, 0 warnings** (`eslint src`)
- **Automated Test Suite (`npm test`):** **5/5 integration suites passed** (`vitest run`, covering all 20 functional scenarios, auth, notifications, waitlist, `Escape` keyboard dismissal, `localStorage` persistence, and accessibility/Hindi attributes)
- **Production Build (`npm run build`):** **Passed** (`vite build` → `dist/index.html` `0.86 kB`, CSS `20.67 kB`, JS `268.38 kB`)
- **Live Headless Chrome QA (`playwright-core` against `vite preview`):** **Passed** — `0` console errors, `0` page errors, `0` failed local requests; `0` horizontal overflow at `1440px`, `1366px`, `768px`, `390px`, and `375px` (including `375px` Hindi + Low-Vision mode); `h1Count = 1` & `imgsWithoutAlt = 0`; `localStorage` persistence confirmed across reload (`6` enrolments); Course Comparison, 2-Step Enrolment error recovery, and Coordinator Verification confirmed in browser.
- **CI/CD Pipeline (`.github/workflows/ci-deploy.yml`):** `quality-and-build` (`npm ci`, `lint`, `test`, `build`) passed on GitHub Actions; `deploy-pages` awaits enabling **Settings → Pages → Source: GitHub Actions** in the GitHub repository.
- **Final Application Status:** **React Prototype & Automated/Browser QA Complete; Pending External Figma Authoring, Real Research Collection, Moderated Usability Testing & GitHub Pages Settings Activation.**

---

## 46. Limitations

1. Primary user interviews (`0/5`) and surveys (`0/30`) require real human participants and have not yet been collected.
2. Moderated Round 1 and Round 2 usability sessions (`0/5` per round) require real human participants, so `+25 pp` and `SUS ≥ 75` targets are unverified.
3. External Figma Design File and Clickable Prototype URLs must be authored in your Figma account.
4. GitHub Pages deployment requires a one-time toggle in GitHub repository **Settings → Pages → GitHub Actions**.

---

## 47. Future Enhancements

- Connect real backend APIs (Razorpay/UPI webhook verification, email/SMS providers).
- Expand Hindi localisation to Coordinator screens and student dashboard/profile.
- Add downloadable PDF invoice generation and cohort calendar `.ics` exports.

---

## 48. Learning Outcomes

- Designing for two-sided EdTech portals requires solving **coordinator accuracy** alongside **learner checkout clarity**.
- Eliminating pricing ambiguity (GST + EMI upfront) and testing Devanagari/Low-Vision scaling directly in React prevents layout defects early.

---

## 49. Conclusion

EduPath establishes a research-grounded architecture, cohesive 4px Design System, inclusive Low-Vision and Hindi experiences, and a verified React + Vite prototype. Completing primary user interviews/survey collection, building the Figma file/prototype, and running Round 1 & Round 2 moderated tests will complete empirical validation for final internship evaluation.

---

## 50. Installation, Maintenance, Extension & Deployment Instructions

```bash
npm install
npm run lint     # Run ESLint static checks
npm test         # Run Vitest functional & integration tests
npm run build    # Create production bundle in dist/
npm run dev      # Start local interactive prototype server
```

### Maintenance & Extension Guide
- **Adding Courses or Changing Pricing Rules:** Update `INITIAL_COURSES` or `calcPricing` (18% GST formula) in `src/data/mockCourses.js`. New courses automatically appear in `CourseListingView`, `CourseComparisonView`, and `CoordinatorWorkspace`.
- **Adding Additional Languages (e.g., Kannada / Tamil):** Add a new locale key alongside `en` and `hi` in `src/data/i18n.js`, include the matching font stack in `index.html` and `src/styles/tokens.css`, and cycle `lang` in `src/App.jsx`.
- **Extending Design Tokens:** All colours, spacing multiples (`4px` grid), radii, and Low-Vision AAA overrides are centralised in `src/styles/tokens.css` so theme adjustments propagate globally without touching component CSS.
- **Stakeholder Presentation Flow (10–12 Min Walkthrough):** (1) Two-sided EdTech abandonment problem → (2) Coursera Heuristic & Udemy Benchmark insights → (3) IA, 5-signal cards & upfront GST transparency → (4) Live demo (`Home → Filters → Compare → 2-Step Enrol Error Recovery → Confirmation → Coordinator Approval → Mobile 375px Hindi & Low-Vision`) → (5) QA results (`0` lint errors, `5/5` integration suites, `0` Chrome console/overflow errors) & honest roadmap for human research/Figma completion.

**Production Deployment (GitHub Pages CI/CD):** Enable **Settings → Pages → Source: GitHub Actions** on `Samhitha0714/EduPath-EdTech-UX-Case-Study`. Every push to `main` runs `.github/workflows/ci-deploy.yml` (`lint → test → build`) and publishes `dist/` automatically.

---

## 51. Final Internship Deliverables Checklist & Evaluation

| # | Requirement | Status | Notes |
|---|-------------|--------|-------|
| 1 | Research of existing product (Coursera Heuristic Evaluation) | **Completed – evidence available** | Section 11 |
| 2 | Two competitor reviews (Coursera & Udemy) | **Completed – evidence available** | Section 12 |
| 3 | 5 real interviews OR 30 real survey responses | **Pending – requires manual action** | Instruments ready (Sections 13–14) |
| 4 | Affinity map completed | **In Progress – partially completed** | Template ready (Section 16); cluster real data |
| 5 | Two personas completed | **In Progress – partially completed** | Provisional (Sections 17–18); validate with research |
| 6 | Current-state journey map completed | **In Progress – partially completed** | Provisional (Section 19); validate with research |
| 7 | HMW statements & prioritisation completed | **Completed – evidence available** | Sections 21–22 |
| 8 | Information architecture completed | **Completed – evidence available** | Section 23 |
| 9 | Low-fidelity wireframes created & evaluated | **In Progress – partially completed** | Blueprints ready (Section 25); draw in Figma & evaluate |
| 10 | High-fidelity Figma screens created | **Pending – requires manual action** | Specs ready; create in Figma account |
| 11 | Design system documented | **Completed – evidence available** | Section 27 + CSS tokens |
| 12 | Clickable Figma prototype created | **Pending – requires manual action** | Connect flows in Figma & add URL (Section 30) |
| 13 | 5 real participants in moderated usability testing | **Pending – requires manual action** | Plan & tasks ready (Sections 33–34) |
| 14 | Three key tasks evaluated | **Pending – requires manual action** | Task definitions ready (Section 34) |
| 15 | Task success improved by ≥ 25% | **Pending – requires manual action** | Formula ready (Section 36); needs R1 & R2 tests |
| 16 | Final SUS score reaches ≥ 75 | **Pending – requires manual action** | Questionnaire & formula ready (Sections 37–38) |
| 17 | Design iterated using real feedback | **Pending – requires manual action** | Format ready (Section 40); needs R1 feedback |
| 18 | Low-vision accessibility states completed | **Completed – evidence available** | Implemented in React (`[data-low-vision]`) + Figma specs |
| 19 | Two Hindi screens completed | **Completed – evidence available** | Implemented in React (`EN / हिंदी`) + Devanagari specs |
| 20 | Final case study & React QA completed | **In Progress – partially completed** | 51-section `README.md` + `5/5` tests & `0` lint errors; awaiting real user data & Figma links |
