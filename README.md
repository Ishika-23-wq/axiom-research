# Axiom Research Labs (axiomresearch.io)

> **Precision Academic Writing, Systematic Data Synthesis, and Peer-Review Standard Research Services.**

A minimal, modern, and responsive web application built for **Axiom Research Labs**, an elite research writing and scientific synthesis agency. Powered by **Next.js 15 (App Router)**, **JavaScript**, **Tailwind CSS v4**, **shadcn/ui primitives**, **Lucide Icons**, and **Supabase (Authentication, Database, and Storage)** with Server Actions, real-time fee calculation, and an authenticated admin dashboard.

---

## 🌟 Key Features

### 1. 🚀 Modern Landing Page (`/`)
- **Hero & Live Intake Tracker**: High-converting headline, stats counter (14,200+ papers, 99.4% approval rate, 280+ PhD specialists), dual CTAs, and a real-time order tracking widget preview.
- **Trust Standards Banner**: Compliance badges for **PRISMA 2020**, Nature/Springer, IEEE, APA 7th, and PubMed search guidelines.
- **Embedded Dynamic Pricing Calculator**: Interactive word count slider, academic level selection, deadline speed multipliers, and included add-ons breakdown.
- **Featured Research Services**: Interactive service cards with category filters, rate per word, turnaround times, and key features.
- **4-Stage Methodology Pipeline**: Step-by-step workflow overview (Protocol formulation, Empirical data modeling, Scholarly drafting, Red-team review).
- **Verified Client Testimonials**: Filterable peer reviews from researchers at Stanford, Cambridge, LSE, and MIT.
- **FAQ Accordion**: Comprehensive answers addressing plagiarism, AI scores, and defense revision policies.

### 2. 📚 Services Showcase (`/services`)
- Detailed breakdown of all 6 core research services:
  1. Doctoral Dissertation & Thesis Writing
  2. Systematic Literature Reviews & Meta-Analysis (PRISMA 2020)
  3. Empirical Data Analysis & Statistical Modeling (R, Python, SPSS, Stata)
  4. Peer-Review Journal Manuscript Drafting (Q1/Q2 indexed)
  5. Grant Proposals & Research Protocols (NIH, NSF, Horizon Europe)
  6. Academic Editing & Proofreading
- Deliverable quality guarantees (Turnitin & Zero-AI certificates, raw code export, unlimited defense revisions).

### 3. 💰 Interactive Pricing Engine & Tier Comparison (`/pricing`)
- Full-page interactive pricing engine calculating estimated fees dynamically based on word count ($1,000$ to $25,000+$ words), academic level (Undergraduate, Master's, Doctoral/PhD, Post-Doc/Faculty), turnaround speed (24h to 14 days), and deliverable add-ons.
- Side-by-side tier comparison cards: **Standard Academic**, **Doctoral & Q1 Journal**, and **Executive & Fast-Track**.

### 4. 📝 Validated Intake Form & Server Actions (`/contact`)
- Intake form capturing client contact info, academic discipline, research topic, word count, deadline, and extra notes.
- Integrated file dropzone preview for sample protocols or reference papers (configured for Supabase Storage uploads).
- Executes Next.js Server Action (`submitOrderAction`) that persists brief data into Supabase `orders` table (or mock store fallback) and returns a unique reference tracking code (e.g. `AX-8942`).

### 5. 🔐 Authenticated Admin Dashboard (`/admin` & `/admin/login`)
- **Secure Authentication**: Supabase Auth login with instant local demo mode access for local testing.
- **Live Metrics**: Overview cards for Total Inquiries, Active Research, Completed Papers, and Total Contract Value.
- **Inquiries & Orders Manager**: Filter and search incoming research briefs, update order statuses (`New`, `In Progress`, `Review`, `Completed`) with live Server Actions, and delete orders.
- **Research Services Manager**: Add new services, edit per-word rates, turnaround times, and descriptions.
- **Testimonials Manager**: Approve and publish verified researcher feedback.
- **Supabase DB & Storage Explorer**: Table schema viewer and storage vault inspector.

---

## 🛠️ Technology Stack & Architecture

- **Framework**: Next.js 15 (App Router, Server Actions, React Server Components)
- **Styling**: Tailwind CSS v4, Vanilla CSS Design System (`app/globals.css`), Glassmorphism, CSS keyframe animations
- **UI & Icons**: Lucide Icons (`lucide-react`), custom accessible UI components (`Button`, `Card`, `Badge`, `Input`, `Textarea`, `Select`)
- **Backend & Database**: Supabase (`@supabase/supabase-js`, `@supabase/ssr`), PostgreSQL SQL schema with Row-Level Security (RLS)
- **Fallback Architecture**: Seamless in-memory `mockStore` fallback so the app runs **100% out of the box locally** even without Supabase environment variables!

---

## 📁 Project Structure

```
axiom-research/
├── app/
│   ├── layout.js                 # Global Root Layout (Navbar, Footer, Fonts)
│   ├── page.js                   # Landing Page
│   ├── services/
│   │   └── page.js               # Services Catalog & Deliverables
│   ├── pricing/
│   │   └── page.js               # Interactive Fee Engine & Tiers
│   ├── contact/
│   │   └── page.js               # Project Brief Intake Form
│   ├── admin/
│   │   ├── page.js               # Authenticated Admin Dashboard
│   │   └── login/
│   │       └── page.js           # Admin Login View
│   ├── actions/
│   │   ├── order-actions.js      # Server Action for intake submission & status updates
│   │   └── content-actions.js    # Server Action for managing services & testimonials
│   └── globals.css               # Design System, CSS variables, glassmorphism
├── components/
│   ├── Navbar.js                 # Header Navigation with Mobile Drawer
│   ├── Footer.js                 # Footer with domain branding & quick links
│   ├── PricingCalculator.js      # Interactive slider & fee calculator
│   ├── ServiceCard.js            # Service card component
│   ├── TestimonialCard.js        # Testimonial review component
│   ├── AdminContentManager.js    # Client-side tabbed admin dashboard
│   └── ui/
│       ├── Button.js             # Reusable Button with loading state
│       ├── Card.js               # Glassmorphic Card
│       ├── Badge.js              # Tag/Badge component
│       ├── Input.js              # Styled input field
│       ├── Textarea.js           # Styled textarea
│       └── Select.js             # Custom select dropdown
├── lib/
│   ├── utils.js                  # Formatting & tailwind-merge helper
│   ├── data.js                   # Seed data for services, testimonials, orders, FAQs
│   └── supabase/
│       ├── client.js             # Browser Supabase Client
│       ├── server.js             # Server Supabase Client
│       └── mockStore.js          # In-memory storage fallback for local dev
├── supabase/
│   └── schema.sql                # Complete SQL script for Supabase Tables, RLS & Storage
├── .env.example                  # Environment variable reference
├── package.json                  # Dependencies & scripts
└── README.md                     # Project documentation
```

---

## ⚡ Quick Start & Local Development

### 1. Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### 2. Installation
Clone the repository and install dependencies:
```bash
cd axiom-research
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

> 💡 **Note**: The application automatically detects if Supabase environment variables are set. If not set, it seamlessly operates using an internal in-memory fallback store (`mockStore.js`), allowing full interactive testing out-of-the-box!

---

## 🗄️ Supabase Configuration & Setup

To connect your live Supabase project:

### 1. Set Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

NEXT_PUBLIC_SITE_NAME="Axiom Research Labs"
NEXT_PUBLIC_SITE_DOMAIN="axiomresearch.io"
```

### 2. Execute SQL Schema Migration
Go to your **Supabase Dashboard -> SQL Editor** and execute the script located in `supabase/schema.sql`.

This will automatically:
- Create `services`, `orders`, and `testimonials` PostgreSQL tables.
- Enable Row-Level Security (RLS) policies for public insert/read and admin access.
- Initialize the `research-briefs` storage bucket for client file attachments.

---

## 🗝️ Admin Portal Access

1. Navigate to `/admin/login` or click **Admin Portal** in the navigation header.
2. For testing without Supabase Auth setup, click the **"Instant Demo Admin Access"** button or log in with:
   - **Email**: `admin@axiomresearch.io`
   - **Password**: `demo` or `admin123`

---

## 🚀 Vercel Deployment

1. Push your code to a GitHub/GitLab repository.
2. Import the project in [Vercel](https://vercel.com).
3. Add your environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) under **Settings -> Environment Variables**.
4. Click **Deploy**. Vercel will automatically build and deploy the Next.js 15 application.

---

## 📄 License

Developed for **Axiom Research Labs** (`axiomresearch.io`). All rights reserved.
