<div align="center">

<img src="public/images/hero-farm.jpg" alt="DHARTI Smart Agricultural Equipment Rental ERP" width="100%" style="border-radius: 14px;" />

<br />

# 🌱 DHARTI — Smart Agricultural Equipment Rental ERP

### *Empowering Farmers. Every Machine, Every Field.*

A full-stack, **3D-powered**, bilingual (**English & हिन्दी**) farm machinery & small-tool rental ERP platform built for **Dharti Agri Rentals** — serving **1,200 small farmers across 40 villages near Indore, MP**.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.2-0F291B?style=for-the-badge&logo=nextdotjs&logoColor=A3E635" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-0F291B?style=for-the-badge&logo=react&logoColor=A3E635" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-0F291B?style=for-the-badge&logo=typescript&logoColor=A3E635" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-0F291B?style=for-the-badge&logo=tailwindcss&logoColor=A3E635" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Three.js-WebGL_3D-0F291B?style=for-the-badge&logo=threedotjs&logoColor=A3E635" alt="Three.js" />
  <img src="https://img.shields.io/badge/SQLite-node%3Asqlite-0F291B?style=for-the-badge&logo=sqlite&logoColor=A3E635" alt="SQLite" />
  <img src="https://img.shields.io/badge/Supabase-Sync-0F291B?style=for-the-badge&logo=supabase&logoColor=A3E635" alt="Supabase" />
  <img src="https://img.shields.io/badge/Razorpay-Payments-0F291B?style=for-the-badge&logo=razorpay&logoColor=A3E635" alt="Razorpay" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Villages_Served-40_Indore-286F48?style=flat-square" alt="40 Villages" />
  <img src="https://img.shields.io/badge/Role_Portals-5_Workspaces-286F48?style=flat-square" alt="5 Portals" />
  <img src="https://img.shields.io/badge/API_Routes-64_Endpoints-286F48?style=flat-square" alt="64 API Routes" />
  <img src="https://img.shields.io/badge/Database_Tables-52_Tables-286F48?style=flat-square" alt="52 Tables" />
  <img src="https://img.shields.io/badge/Agri_GST-₹0_Exempt-65A30D?style=flat-square" alt="GST ₹0" />
  <img src="https://img.shields.io/badge/Languages-English_%7C_हिन्दी-65A30D?style=flat-square" alt="Bilingual" />
</p>

---

[✨ Visual Tour](#-visual-highlights) • [🚜 Fleet Gallery](#-fleet--small-tool-catalog) • [🏗️ Architecture](#-system-architecture) • [👥 5 Portals](#-five-role-based-workspaces) • [🚀 Quick Start](#-quick-start-run-from-scratch) • [🔐 Security](#-security-hardening)

</div>

---

## ✨ Visual Highlights

<table>
  <tr>
    <td width="50%" align="center">
      <img src="public/images/login-hero-farmer.jpg" alt="DHARTI Editorial Platform" width="100%" />
      <br /><sub><b>🌾 Real-World Agricultural Domain</b> — Built for soybean & wheat cycles across Indore</sub>
    </td>
    <td width="50%" align="center">
      <br />
      <h3>🔦 3D WebGL Tractor Login Choreography</h3>
      <p align="left">
        <b>100% procedural Three.js tractor</b> rendered in real time with PBR clearcoat paint, lugged tires, furrowed damp soil textures, dust motes, exhaust puffs & custom <b>GLSL volumetric headlight cones</b>:
      </p>
      <div align="left">
        1️⃣ <b>Entrance</b> — Tractor drives in fast & brakes smoothly<br />
        2️⃣ <b>Left Beam ON</b> — Spotlights & unlocks <code>Email / Mobile</code><br />
        3️⃣ <b>Dual Beams ON</b> — Reveals <code>Password</code> (or Quick Role hover glow)<br />
        4️⃣ <b>Sign In</b> — Camera swoops low past the hood into your workspace!
      </div>
      <br />
    </td>
  </tr>
</table>

---

## 🚜 Fleet & Small-Tool Catalog

### Heavy Machinery (GST ₹0 Exempt)

| <img src="public/images/tractor.jpg" width="220" alt="Tractor + Rotavator" /> | <img src="public/images/seed-drill.jpg" width="220" alt="Seed Drill" /> | <img src="public/images/harvester.jpg" width="220" alt="Combine Harvester" /> | <img src="public/images/straw-reaper.jpg" width="220" alt="Straw Reaper" /> |
| :---: | :---: | :---: | :---: |
| **Tractor + Rotavator** | **Seed Drill** | **Combine Harvester** | **Straw Reaper** |
| `₹1,000 / hr` · Soil prep | `₹900 / ac` · Row sowing | `₹2,000 / ac` · Cut & thresh | `₹1,200 / ac` · No stubble burn |

### Small Tools Store (`₹1,000` Security Deposit + Camera Condition Photos)

| <img src="public/images/battery-sprayer.jpg" width="220" alt="Battery Sprayer 16L" /> | <img src="public/images/water-pump.jpg" width="220" alt="Water Pump 5HP" /> | <img src="public/images/power-weeder.jpg" width="220" alt="Power Weeder" /> | <img src="public/images/brush-cutter.jpg" width="220" alt="Brush Cutter" /> |
| :---: | :---: | :---: | :---: |
| **Battery Sprayer 16L** | **Water Pump 5HP** | **Power Weeder** | **Brush Cutter** |
| `₹300 / day` · Whitefly care | `₹300 / day` · Irrigation | `₹300 / day` · Inter-row | `₹300 / day` · Mini reaper |

---

## 🔄 End-to-End Rental Lifecycle

```mermaid
flowchart LR
    A["🌾 Farmer Books\n(Min ₹2,000 Wallet Gate)"] --> B["📋 Fair Queue\n(Work-Based Predictor)"]
    B --> C["🧑‍💼 Manager Allocates\n(Machine + Operator)"]
    C --> D["🚜 Operator Field Work\n(OTP Sign-In + Meter + Diesel)"]
    D --> E{"Mid-Field\nIssue?"}
    E -- "Yes" --> F["⇄ Substitute Handover\n(Auto Partial Wage Split)"]
    F --> D
    E -- "Breakdown" --> G["🔧 Mechanic Repair\n(Parts + Cost Lock + Chat)"]
    G --> C
    E -- "No" --> H["✅ OTP Sign-Off + Photo\n(Stuck Hours Excluded)"]
    H --> I["🧾 GST ₹0 Invoice & Pay\n(Razorpay / UPI / Cash / Mandi)"]
```

---

## 🏗️ System Architecture

```mermaid
graph TB
    subgraph Client["Frontend Layer (Next.js 15 + React 19)"]
        UI["5 Role Portals\nOwner · Manager · Operator · Mechanic · Farmer"]
        TJS["Three.js WebGL 3D\nTractor Login + GLSL Beams"]
        SPL["Spline 3D\nOwner ERP Analytics Hub"]
        CH["Recharts + Framer Motion\nLive ERP Dashboards"]
        EXP["jsPDF + SheetJS\nPDF Invoices & Excel Exports"]
    end

    subgraph Server["Backend Layer (Next.js App Router APIs — 64 Routes)"]
        AUTH["Auth & RBAC\nscrypt + HMAC Cookies"]
        SCH["Scheduling Engine\nPer-Acre Predictor & Locks"]
        OPS["Operations APIs\nJobs · OTP · Substitute · Chat"]
        FIN["Finance APIs\nWallet · Razorpay · Wages · Loans"]
        WTH["Weather API\nOpenWeatherMap + Open-Meteo"]
    end

    subgraph Data["Data & Sync Layer"]
        DB[("SQLite (node:sqlite)\n52 Tables · WAL Mode")]
        SUPA[("Supabase Cloud Sync\ndharti_web (password_hash stripped)")]
    end

    UI --> AUTH
    UI --> SCH
    UI --> OPS
    UI --> FIN
    UI --> WTH
    TJS --> UI
    SPL --> UI
    CH --> UI
    EXP --> UI
    AUTH & SCH & OPS & FIN --> DB
    DB -. "Realtime Proxy Sync" .-> SUPA
```

---

## 👥 Five Role-Based Workspaces

| Portal | Route | Key Features |
| :--- | :---: | :--- |
| 👑 **Owner / Super Admin** | `/owner` | **Spline 3D Analytics Hub**, YoY growth & cash flow charts, profitability per machine, diesel anomaly logs, payroll, tractor loans & **40% harvester subsidy** tracking, PDF/Excel exports, live universal search. |
| 🧑‍💼 **Rental Manager** | `/manager` | Urgent alerts (**Substitute Operator**, leaves, breakdowns), **Register Farmer / Operator / Mechanic** with visible PIN setup & **initial wallet deposit**, Fair Queue (`Allocate` / `Reallocate` / `Cancel - Allocation`), Sarpanch group bookings, **Mechanic Chat** (5s auto-sync), **Live Weather & 100 mm Rainfall**, tool inspections. |
| 🚜 **Equipment Operator** | `/operator` | **Today's Jobs** in Google Maps route order, **1-hour Lunch Break** switch (PIN `100`), Warehouse Collect/Deploy, **Start Meter & OTP Sign-In**, **Arriving Late?**, **`⇄ Need Substitute Operator`** mid-field handover, Finish Job + photo + Sign-Off OTP, **Past Works**, **Wages**, **Apply Leave**, **Stuck-in-Soil**, **Diesel & Logs**. |
| 🔧 **Equipment Mechanic** | `/mechanic` | **Service Alerts & Date Blocking** (auto-notifies affected farmers), **Breakdowns & Repairs** (`repair_cost`, `downtime_hours`, spare parts — locked to Mechanic/Owner), **Fleet & Repair History**, **Manager Chat** (5s auto-sync), **Alerts**. |
| 🌾 **Farmer** | `/farmer` | Color-coded **Wallet pill** (`≥ ₹2,000` gate) with **Razorpay** top-up, **My Fields** (Bigha → Acre), **Book Equipment** (editable Start/End times, multi-field batching, Sarpanch groups), **Rent Tools** (camera condition photos, waitlist, ₹1,000 deposit ledger), **My Bookings** (live handover badges, availability-checked reschedule), **Verify Work**, **Bills & Payments** (GST ₹0 PDF, Pay Later Mandi), **Queries & Support**. |

---

## 🧩 Operational Scenes Solved

| # | Scene | Problem Solved |
| :---: | :--- | :--- |
| **1** | ☁️ **Calls before the monsoon** | Fields saved once in acres (**Bigha → Acre**), **Sarpanch Group Bookings** with agreed `%` discounts, bilingual confirmations. |
| **2** | 🌧️ **After the 100 mm rain** | **100 mm rainfall sowing trigger**, fair visible queue (`Q#1`, `Q#2`), work-based availability predictor, same-field lock, `₹2,000` wallet gate. |
| **3** | 🚜 **Stuck in the black soil** | Hour meter + diesel + finished field photo, **4-digit Sign-In/Off OTP**, **Stuck-in-Soil** excluded from bills, **mid-field Substitute handover**. |
| **4** | 🦟 **Whitefly in August** | **13-tool catalog**, camera condition photos on checkout & shop delivery return, Good/Bad inspection, **₹1,000 deposit** damage deduction, waitlist. |
| **5** | 🌾 **Wheat harvest in March** | Engine-hour **Service Alerts**, **Service Blocks**, instant **Breakdown Dispatch**, spare parts stock, **Manager ↔ Mechanic live chat**, **Straw Reaper**. |
| **6** | 💰 **After the wheat is sold** | **GST ₹0** itemized PDF bills, **Razorpay / UPI / Cash + OTP / Mandi Pay Later**, operator wages, loans/EMIs, **40% subsidy** ledger, ERP analytics. |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js `15.2` (App Router), React `19`, TypeScript `5.7`, Tailwind CSS `3.4`, Lucide React |
| **3D & Motion** | Three.js `0.187` (WebGL PBR + GLSL shaders), Spline 3D, Framer Motion `15` |
| **Charts & Exports** | Recharts `2.15`, jsPDF `2.5` + AutoTable, SheetJS (`xlsx` `0.18`) |
| **Backend & Validation** | Next.js Route Handlers (`64` files), Zod `3.24` |
| **Database & Sync** | Built-in `node:sqlite` (`52` tables, WAL mode), Supabase JS (`dharti_web` Edge Function sync) |
| **Integrations** | OpenWeatherMap API (+ zero-key Open-Meteo fallback), Razorpay (`DEMO` & `LIVE` HMAC verified) |
| **Typography** | Google Fonts via `next/font`: **Inter**, **Outfit**, **Fraunces** |

---

## 🚀 Quick Start (Run from Scratch)

> **Prerequisite:** **Node.js `>= 22.5`** (tested on **Node.js v24**) for built-in `node:sqlite`.

```bash
# 1. Clone the repository
git clone https://github.com/Prasanth4734f/DHARTI---Agri-Equipment-Rental-ERP.git
cd DHARTI---Agri-Equipment-Rental-ERP

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local

# 4. Generate a strong session secret for DHARTI_SESSION_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# 5. Build & start production server
npm run build
npm start
```

Open **`http://localhost:3000`** *(or `npx next start -p 3001` for port `3001`)*.  
The SQLite database (**`data/dharti.db`**) is **automatically created and seeded** on the first request!

---

<details>
<summary><b>⚙️ Environment Variables (Click to expand)</b></summary>
<br />

| Variable | Required? | Description |
| :--- | :---: | :--- |
| `DHARTI_SESSION_SECRET` | **Recommended** | 64-char random hex secret for signing `dharti_session` HMAC-SHA256 cookies |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL for cloud sync (`dharti_web` schema) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anon key for Edge Function `/functions/v1/dharti-sync` |
| `OPENWEATHER_API_KEY` | Optional | OpenWeatherMap key (auto-falls back to free **Open-Meteo** when unset) |
| `RAZORPAY_KEY_ID` | Optional | Razorpay Key ID (runs in `DEMO` modal when unset) |
| `RAZORPAY_KEY_SECRET` | Optional | Razorpay Secret (strictly disables `DEMO` mode & enforces HMAC signatures) |

</details>

<details>
<summary><b>🔑 Demo Login Accounts (Click to expand)</b></summary>
<br />

Default password for all seeded demo accounts: **`Dharti@2026`**

| Role | Login ID / Email |
| :--- | :--- |
| **Owner** | `owner@dharti.in` |
| **Manager** | `manager@dharti.in` |
| **Operators (`OP-01` – `OP-10`)** | `operator1@dharti.in` … `operator10@dharti.in` *(or `OP-01` .. `OP-10`)* |
| **Mechanics** | `mechanic1@dharti.in`, `mechanic2@dharti.in`, `mechanic3@dharti.in` |
| **Farmer** | `farmer@dharti.in` *(or mobile / `FRM-1001`)* |

</details>

<details>
<summary><b>📡 API Endpoints Overview (Click to expand)</b></summary>
<br />

| Area | Routes |
| :--- | :--- |
| **Auth** | `POST /api/auth/login`, `/logout`, `/register-farmer`, `GET /api/auth/me` |
| **People** | `GET/POST /api/farmers`, `/api/operators`, `/api/mechanics` |
| **Bookings** | `GET/POST /api/bookings`, `/predict`, `/allocate`, `/cancel`, `/groups`, `/queue-override` |
| **Field Ops** | `GET /api/jobs`, `POST /api/jobs/[id]/status`, `/otp`, `/cash-status`, `/diesel`, `/stuck`, `/warehouse`, `/reject`, `/extend`, `/substitute` |
| **Maintenance** | `GET /api/maintenance`, `POST /breakdown`, `/breakdown/[id]/assign`, `/service`, `GET/POST /api/mechanic/service-block`, `/api/spare-parts` |
| **Tools** | `GET /api/tools`, `POST /checkout`, `/approve`, `/request-return`, `/return`, `/waitlist` |
| **Finance** | `GET/POST /api/wallet`, `/api/payments/razorpay/order`, `/verify`, `/api/finance/invoices`, `/payments`, `/wages`, `/loans`, `/subsidies`, `/ledgers`, `/remind`, `/cash-otp` |
| **Live & System** | `GET/POST /api/chat?thread=MANAGER_MECHANIC`, `GET /api/weather?city=Indore`, `GET/POST /api/rainfall`, `/api/complaints`, `POST /api/upload`, `GET/POST /api/supabase/status` *(OWNER only)* |

</details>

---

## 🔐 Security Hardening

- **Zero secrets or live DBs committed:** `.env.local`, `data/*.db`, `data/backups/`, and `backups/` are strictly git-ignored.
- **Credential scrubbing:** `password_hash` is automatically stripped from `users` payloads before syncing to Supabase.
- **RBAC Enforcement:** `61+` API routes enforce `requireRole()` / `getSession()`; `/api/supabase/status` is locked to `OWNER`; unauthenticated `/api/meta` returns only public village names.
- **Upload Protection:** `/api/upload` allows only `.jpg`, `.jpeg`, `.png`, `.webp` images with MIME validation and a **5 MB** limit.
- **Payment Integrity:** Setting `RAZORPAY_KEY_SECRET` strictly disables `DEMO` mode and enforces HMAC-SHA256 verification.
- **HTTP Security Headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

---

<div align="center">

<sub>Built with ❤️ for Indian Agriculture · <b>DHARTI Agri Rentals — Indore, Madhya Pradesh</b></sub>

</div>
