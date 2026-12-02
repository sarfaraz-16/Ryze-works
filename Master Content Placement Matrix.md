# RYZE WORKS — Master Content Placement Matrix & SRS Ingestion Guide

This document maps all 25 sections of the client intake questionnaire / Software Requirements Specification (`software req spec ryze.pdf`) directly to the corresponding files, database tables, components, and storage locations in the **RYZE WORKS** codebase.

---

## 1. Architectural Overview & Data Flow

```mermaid
flowchart TD
    SRS["Client-Approved SRS (software req spec ryze.pdf)"] --> P1["Phase 1: Static Constants & Metadata\n(siteData.ts, layout.tsx, Footer.tsx)"]
    SRS --> P2["Phase 2: Database Sync\n(Supabase PostgreSQL via scripts/seed.js)"]
    SRS --> P3["Phase 3: Brand Media & Storage\n(public/ & Supabase 'resumes' / CDN)"]
    P1 --> P4["Phase 4: AI Vector Embeddings Sync\n(scripts/seed_embeddings.js -> pgvector)"]
    P2 --> P4
    P4 --> QA["Phase 5: Automated Testing\n(scripts/run_all_acceptance_tests.js)"]
```

---

## 2. 25-Section Master Content Placement Matrix

### Sections 1 & 2: Purpose, Positioning & General Company Information `[STATUS: ✅ APPROVED & INGESTED]`

> **Client Document Source:** `1 AND 2 PURPOSE,GENERAL COMPANY INFO.pdf`

| SRS Field | Client-Approved Value | Destination Codebase File(s) | Status |
| :--- | :--- | :--- | :--- |
| **Official Company Name** | **Ryzeworks** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/layout.tsx`](file:///d:/RYZE%20WEBSITE/app/layout.tsx) | ✅ Ingested |
| **Parent Company** | **AINTRIX Global Pvt. Ltd.** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`components/layout/Footer.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Footer.tsx), [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **Official Tagline** | *Vision Into Influence. Creativity Into Distinction.* | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/layout.tsx`](file:///d:/RYZE%20WEBSITE/app/layout.tsx), [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **Positioning** | *A creative and technology partner that helps businesses build stronger brands, create meaningful digital experiences and grow through content, marketing and digital solutions.* | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/layout.tsx`](file:///d:/RYZE%20WEBSITE/app/layout.tsx) | ✅ Ingested |
| **Primary Audiences** | Founders, SMEs, local and emerging brands, growing businesses, and organisations seeking branding, content, marketing, or automation support | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), Target Audience mapping | ✅ Ingested |
| **Primary Conversion Goal** | Qualified business enquiry / discovery call | [`app/start-a-project/page.tsx`](file:///d:/RYZE%20WEBSITE/app/start-a-project/page.tsx), [`app/contact/page.tsx`](file:///d:/RYZE%20WEBSITE/app/contact/page.tsx) | ✅ Ingested |
| **Year Established** | **2025** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx), [`components/layout/Footer.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Footer.tsx) | ✅ Ingested |
| **Director** | **Shanmuga Priya G** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **Current Location / Address** | **93/50, Ramakrishna Mutt Rd, Mandaveli, Chennai, Chennai -600028, Tamil Nadu** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/contact/page.tsx`](file:///d:/RYZE%20WEBSITE/app/contact/page.tsx), [`components/layout/Footer.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Footer.tsx) | ✅ Ingested |
| **Official Email** | **teamryzeworks@gmail.com** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/contact/page.tsx`](file:///d:/RYZE%20WEBSITE/app/contact/page.tsx), [`components/layout/Footer.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Footer.tsx) | ✅ Ingested |
| **Official Phone** | **8870605033 (+91 88706 05033)** | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/contact/page.tsx`](file:///d:/RYZE%20WEBSITE/app/contact/page.tsx), [`components/layout/Footer.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Footer.tsx) | ✅ Ingested |
| **Short Description** | "Ryzeworks is a creative branding and marketing company that transforms business visions into distinctive, memorable brands..." | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/layout.tsx`](file:///d:/RYZE%20WEBSITE/app/layout.tsx) (SEO) | ✅ Ingested |
| **Detailed Description** | Full story on challenging conventions, raising creative standards, and building brands that command attention | [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx), [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts) | ✅ Ingested |

---

### Section 3: Home Page Sections `[STATUS: ✅ INGESTED PER SRS v0.2]`

> **Client Document Source:** `Ryzeworks_SRS_Updated.pdf` (01 December 2026 | Draft v0.2)

| SRS Subsection | Content Received / Status | Destination Codebase File(s) | Status |
| :--- | :--- | :--- | :--- |
| **3.1 Hero Section** | **Headline:** "From Brand Recognition to Business Conversion."<br/>**CTAs:** "Let's Turn Your Brand Into Your Competitive Edge" (`/contact`) & "Explore Our Creative Work" (`/work`) | [`components/sections/IntroSequence.tsx`](file:///d:/RYZE%20WEBSITE/components/sections/IntroSequence.tsx) | ✅ Ingested |
| **3.2 Company Introduction** | What Ryzeworks does, 6 Target Industries, 6 Key Differentiators, Positioning statement | [`components/sections/WhatWeDo.tsx`](file:///d:/RYZE%20WEBSITE/components/sections/WhatWeDo.tsx), [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **3.3 Trusted By / Clients** | 10 Client Names: `Velve unisex salon`, `Eththisai`, `Happy Break`, `Hair Mechanix`, `SAS Fitness`, `Reybha Couture`, `MRL solutions`, `Sri Pragyaa CA institute`, `Narchuvai foods`, `Studio madras` | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts) (`TRUSTED_CLIENTS`), [`components/sections/TrustedBy.tsx`](file:///d:/RYZE%20WEBSITE/components/sections/TrustedBy.tsx) | ✅ Ingested (Logos pending) |
| **3.4 Homepage Services** | All 10 Services linking via `"Explore Service →"` to `/services/[slug]` | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`components/sections/WhatWeDo.tsx`](file:///d:/RYZE%20WEBSITE/components/sections/WhatWeDo.tsx), Supabase `services` | ✅ Ingested |
| **3.5 Featured Projects** | 4 Candidate Projects: `Narchuvai Foods`, `Sri Pragyaa`, `Eththisai`, `China India Business Bridge (CIBB)` | [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`components/sections/FeaturedWork.tsx`](file:///d:/RYZE%20WEBSITE/components/sections/FeaturedWork.tsx), Supabase `projects` | ✅ Ingested |
| **3.6 Testimonials** | Marked `N/A — Testimonials, as supplied. Hide homepage section.` | [`app/page.tsx`](file:///d:/RYZE%20WEBSITE/app/page.tsx) (Hidden), [`components/layout/Navbar.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Navbar.tsx) | ✅ Hidden |
| **3.7 Latest Insights** | Marked `N/A` on homepage (`Articles` available on `/insights` per Section 10) | [`app/page.tsx`](file:///d:/RYZE%20WEBSITE/app/page.tsx) (Hidden on home) | ✅ Hidden |

---

### Section 4: About Page `[STATUS: ✅ INGESTED PER SRS v0.2]`

| SRS Field | Content Received / Status | Destination Codebase File(s) | Status |
| :--- | :--- | :--- | :--- |
| **Company Narrative & Why Established** | Redefining creativity and marketing in India; challenging conventions | [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **Mission & Vision** | Mission: Redefine standards & empower talent. Vision: Build pioneering Creative Infrastructure | [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **8 Core Values** | 1–8 values displayed (`Think Beyond Convention` to `Collective Progress`) | [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **Positioning & Differentiators** | Current: Creative & Marketing Agency. Long-term: Creative Infrastructure | [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx) | ✅ Ingested |
| **Leadership** | **Shanmuga Priya G — Director, CEO** | [`app/about/page.tsx`](file:///d:/RYZE%20WEBSITE/app/about/page.tsx), [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts) | ✅ Ingested |

---

### Sections 5 & 6: Services & Individual Service Pages `[STATUS: ✅ INGESTED PER SRS v0.2]`

| SRS Field | Content Received / Status | Destination Codebase File(s) | Status |
| :--- | :--- | :--- | :--- |
| **10 Service Pages** (`/services/[slug]`) | Full Category, Problem/Client Need, Target Clients, Ryzeworks Approach, 4-Step Proposed Process, Typical Deliverables, and CTA (`Discuss Your Project → /contact`) for all 10 services | [`app/services/page.tsx`](file:///d:/RYZE%20WEBSITE/app/services/page.tsx), [`app/services/[slug]/page.tsx`](file:///d:/RYZE%20WEBSITE/app/services/[slug]/page.tsx), [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), Supabase `services` | ✅ Ingested |

---

### Sections 7 & 8: Projects, Work & Case Studies `[STATUS: ✅ INGESTED PER SRS v0.2]`
| SRS Field Requested | Destination Codebase File(s) | Destination Database / Status |
| :--- | :--- | :--- |
| **Projects Listing & Detail** (`Narchuvai Foods`, `Sri Pragyaa`, `Eththisai`, `CIBB`) | [`app/projects/page.tsx`](file:///d:/RYZE%20WEBSITE/app/projects/page.tsx), [`app/projects/[slug]/page.tsx`](file:///d:/RYZE%20WEBSITE/app/projects/[slug]/page.tsx) | ✅ Ingested in Supabase `projects` & `project_services` |
| **Case Study Narrative** (`Narchuvai Foods` in-progress draft) | [`app/case-studies/page.tsx`](file:///d:/RYZE%20WEBSITE/app/case-studies/page.tsx), [`app/case-studies/[slug]/page.tsx`](file:///d:/RYZE%20WEBSITE/app/case-studies/[slug]/page.tsx) | ✅ Ingested in Supabase `case_studies` |

---

### Section 9: Testimonials Page `[STATUS: ⛔ N/A — HIDDEN FROM NAV/FOOTER/HOME]`
- Marked `N/A` in `Ryzeworks_SRS_Updated.pdf`. Removed from `Navbar`, `Footer`, `Home`, and `sitemap.ts`; placeholder rows quarantined in Supabase.

---

### Section 10: Insights / Blog / Articles `[STATUS: ✅ INGESTED PER SRS v0.2]`
- 5 Categories (`Branding`, `Business Growth`, `Creative & Design`, `Digital Marketing`, `Content Strategy`) and 3 full article drafts ingested into [`data/siteData.ts`](file:///d:/RYZE%20WEBSITE/data/siteData.ts), [`app/insights/InsightsClient.tsx`](file:///d:/RYZE%20WEBSITE/app/insights/InsightsClient.tsx), and Supabase `articles`.

---

### Sections 11 & 12: Ryzeworks AI & AI Lab `[STATUS: ⛔ N/A — HIDDEN FROM NAV/FOOTER/HOME]`
- Marked `N/A` in `Ryzeworks_SRS_Updated.pdf`. Removed from `Navbar`, `Footer`, `Home`, and `sitemap.ts`.

---

### Section 13: Careers Page `[STATUS: ✅ INGESTED PER SRS v0.2]`
- 4 Chennai roles (`Business Development Executive`, `Video Editor`, `Graphic Designer`, `Content Writer`) with Required Skills, Responsibilities, Preferred Skills, and 4-stage Application Process ingested into [`app/careers/page.tsx`](file:///d:/RYZE%20WEBSITE/app/careers/page.tsx) and Supabase `career_roles`.

---

### Section 14: Contact Page `[STATUS: ✅ INGESTED PER SRS v0.2]`
- Updated [`app/contact/page.tsx`](file:///d:/RYZE%20WEBSITE/app/contact/page.tsx) with Section 14 headline, 10-service dropdown, required/optional fields, Privacy notice consent, `?type=partnership` routing, and official auto-reply confirmation message.

---

### Section 15: Partnerships Page `[STATUS: ✅ INGESTED PER SRS v0.2]`
- Updated [`app/partners/page.tsx`](file:///d:/RYZE%20WEBSITE/app/partners/page.tsx) with 4 partnership tracks, eligibility, benefits, 4-step workflow, and CTA `Explore a Partnership → /contact?type=partnership`.

---

### Sections 16 & 17: Advertise / Media Kit & Social Media `[STATUS: ⛔ N/A — REMOVED / TEMPORARILY HIDDEN]`
- Removed `Advertise` and `Media Kit` links and temporarily hid social media links from [`components/layout/Footer.tsx`](file:///d:/RYZE%20WEBSITE/components/layout/Footer.tsx) and `sitemap.ts`.
| **Application Submission Form** | `app/careers/page.tsx`, `app/api/careers/apply/route.ts` | Supabase table: `job_applications` |
| **Resume Upload Storage** | `app/api/careers/apply/route.ts` | Supabase Storage Bucket: `resumes` (Private RLS) |
| **Admin Hiring Desk** | `app/admin/careers/page.tsx`, `app/admin/careers/ApplicationsDeskClient.tsx` | Admin management (`submitted`, `reviewing`, `hired`) |

---

### Section 14: Contact Page & Lead Capture
| SRS Field Requested | Destination Codebase File(s) | Destination Database / Storage |
| :--- | :--- | :--- |
| **General Contact Details & Address** | `app/contact/page.tsx`, `data/siteData.ts` (`SITE_CONTACT`) | Contact cards |
| **Department Routing** (Business, Careers, Media, Support) | `app/contact/page.tsx` | Form routing logic |
| **Inbound Lead Submission / Start a Project** | `app/start-a-project/page.tsx`, `app/api/leads/route.ts` | Inserts into Supabase `leads` with Zod validation |
| **Admin Leads Inbox** | `app/admin/leads/page.tsx`, `app/admin/leads/LeadsDeskClient.tsx` | Admin status updates (`new`, `contacted`, `converted`) |

---

### Sections 15 & 16: Partnerships, Advertise & Media Kit
| SRS Field Requested | Destination Codebase File(s) | Destination Database / Storage |
| :--- | :--- | :--- |
| **Partnership Tiers & Process** | `app/partners/page.tsx` | Partner benefits & CTA |
| **Advertising Options & Commercial Form** | `app/advertise/page.tsx`, `components/commercial/AdvertiserInquiryForm.tsx` | Inserts into `leads` (`type = 'advertising'`) |
| **Downloadable Media Kit** | `app/media-kit/page.tsx` | `public/downloads/ryze-media-kit.pdf` |

---

### Sections 17 & 19: Social Media & Brand Assets
| SRS Field Requested | Destination Codebase File(s) | Destination Database / Storage |
| :--- | :--- | :--- |
| **Active Social Handles** | `components/layout/Footer.tsx`, `components/layout/Navbar.tsx` | Static constants |
| **Logos (SVG, PNG, Light, Dark)** | `public/images/`, `components/layout/Navbar.tsx`, `app/favicon.ico` | CDN / Static assets |
| **Brand Photography & Graphics** | `public/images/` | Static assets |

---

### Sections 18, 20–24: Legal, Compliance, Governance & Exclusions
| SRS Field Requested | Destination Codebase File(s) | Governance & RLS Rules |
| :--- | :--- | :--- |
| **Privacy Policy** | `app/privacy/page.tsx` | GDPR / DPDP compliance copy |
| **Terms of Use** | `app/terms/page.tsx` | Legal disclaimers & IP protection |
| **Cookie Policy** | `app/cookie-policy/page.tsx` | Cookie categories & tracking disclosures |
| **AI Disclosure Statement** | `app/ai-disclosure/page.tsx` | AI generation transparency & boundaries |
| **NDA / Confidentiality Guard** | `supabase/schema.sql` | RLS strict filter: `status = 'published'` & `is_verified = true` |
| **Content Approval Contacts** | `supabase` `profiles` table | Admin roles (`editor`, `admin`) |

---

## 3. Ingestion & Execution Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Admin as RYZE Team
    participant Code as Codebase (siteData.ts / UI)
    participant DB as Supabase PostgreSQL
    participant AI as Gemini Vector Engine (pgvector)
    participant QA as Test Suite

    Admin->>Code: 1. Update static constants & copy in data/siteData.ts
    Admin->>DB: 2. Run node scripts/seed.js (Services, Projects, Careers)
    Admin->>Code: 3. Place media files into public/images/
    Admin->>AI: 4. Run node scripts/seed_embeddings.js (Vector RAG)
    Admin->>QA: 5. Run npm run test:acceptance
```

### Ingestion Commands:
1. **Database Seeding:**
   ```bash
   node scripts/seed.js
   ```
2. **AI Embeddings Generation:**
   ```bash
   node scripts/seed_embeddings.js
   ```
3. **Run Acceptance Testing:**
   ```bash
   npm run test:acceptance
   ```
4. **Development Preview:**
   ```bash
   npm run dev
   ```

