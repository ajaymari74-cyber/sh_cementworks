# Sri Hrish Cement Works — Supabase Database & Backend Step-by-Step Guide

> **Author / Maintainer:** Ajay M  
> **Project:** Sri Hrish Cement Works — Public Website + Standalone CRM  
> **Stack:** React 19 + Vite (Frontend) · Node.js + Express + TypeScript (Backend) · Supabase PostgreSQL (Database)

---

## 1. Is Your Database Storing Data Right Now? (Current Status)

**Yes — locally right now, without `DATABASE_URL`, your live data is saved to a local JSON database file (`server/data/db.json`).**  
As soon as you add your Supabase `DATABASE_URL` inside `.env`, `server/src/db/store.ts` automatically connects to **Supabase PostgreSQL**, creates the `crm_live_state` persistence table on server startup (`initDatabaseStore()`), and syncs every create/update/delete/restore operation live to PostgreSQL.

Additionally, your project already includes the complete **24-table relational SQL schema** and **clean seed script**:
- Schema migration: `supabase/migrations/001_initial_schema.sql`
- Clean initial seed (products, site assets, shipping rules, zero dummy CRM data, zero default offers): `supabase/seed.sql`

---

## 2. Step-by-Step: Create & Configure Your Supabase Database

### Step 1: Create a Free Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and sign in with GitHub or Google.
2. Click **New Project** under your Organization.
3. Fill in the project details:
   - **Name:** `sri-hrish-cement-crm`
   - **Database Password:** Generate a strong password (save it securely; avoid special characters like `@`, `#`, `?` or URL-encode them if used in connection strings).
   - **Region:** **South Asia (Mumbai) `ap-south-1`** (lowest latency for Tamil Nadu / India).
   - **Pricing Plan:** **Free Tier** (500 MB PostgreSQL database + 1 GB Storage + 50,000 MAUs).
4. Click **Create new project** and wait ~2 minutes for provisioning.

### Step 2: Create All 24 Project Tables in Supabase SQL Editor
1. In the left sidebar of Supabase, open **SQL Editor**.
2. Click **+ New query**.
3. Open your workspace file `supabase/migrations/001_initial_schema.sql`, copy the entire SQL script, and paste it into the Supabase SQL Editor.
4. Click **Run** (`Ctrl + Enter`).
   - This creates:
     - `customers`, `otp_codes`
     - `products` (including `factory_making_price` for piece-rate post/slab making)
     - `orders`, `order_items`, `order_payments`
     - `employees`, `employee_work_logs` (supports both `FACTORY` piece-rate & `FIELD` per-day salary), `employee_expenses`, `employee_salary_payments`
     - `crm_projects`, `crm_project_materials`
     - `offers`, `hero_slides`, `project_images`, `customer_reviews`, `shipping_rules`, `brochures`, `site_assets`
     - `notifications`, `activity_logs`, `daily_analytics`, `recovery_bin`, `crm_backups`
5. Verify in **Table Editor** (left sidebar) that all tables appear cleanly.

### Step 3: Load Clean Initial Products, Shipping Rules & Site Assets
1. In **SQL Editor**, open another **+ New query**.
2. Open `supabase/seed.sql`, copy all contents, paste, and click **Run**.
3. Confirm what gets seeded:
   - Your official **Sri Hrish Cement Works** products (including `Precast RCC H-Column Post (Pillar)` with `factory_making_price = 55` and `Precast Interlocking Wall Slab (Panel)` with `factory_making_price = 40`).
   - Site logo, brochures metadata, shipping rules for **Tamil Nadu**, **Kerala**, **Karnataka**, **Puducherry**, **Andhra Pradesh**, and **Other States**.
   - **Zero dummy orders, zero dummy customers, zero dummy offers, zero dummy employees.** Any offer you create later in the CRM **Offers** tab will immediately appear on your public website.

### Step 4: (Optional) Create Supabase Storage Bucket for Product / Project Images & PDF Invoices
1. Go to **Storage** in the Supabase left sidebar.
2. Click **New bucket**:
   - **Name:** `shcw-media`
   - **Public bucket:** Toggle **ON** (so product/project/slider images load fast on the website; keep invoices in a private bucket `shcw-invoices` if you upload them directly to Storage).
3. Under **Project Settings → API**, note your:
   - `Project URL` (`SUPABASE_URL`)
   - `anon public` key
   - `service_role` secret key (never expose `service_role` in React frontend!).

### Step 5: Get Your PostgreSQL `DATABASE_URL` & `@supabase/server` Keys
1. Click **Connect** at the top of your Supabase Dashboard (or **Project Settings → Database**).
2. Choose **Connection string → URI**.
3. Select **Session pooler** (recommended for IPv4/IPv6 + persistent Node.js Express servers like Render, Railway, or local Windows dev).
4. Copy the URI — it looks like:
   ```text
   postgresql://postgres.<your-project-ref>:<YOUR-DB-PASSWORD>@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres
   ```
5. Replace `[YOUR-PASSWORD]` with your real database password (**important:** if your password contains `@`, URL-encode `@` as `%40`, e.g., `MyPass@2026` → `MyPass%402026`).
6. In **Project Settings → API Keys**, copy:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_...`)
   - `SUPABASE_SECRET_KEY` (`sb_secret_...` — unmasked)
   - `SUPABASE_JWKS_URL` (`https://<project-ref>.supabase.co/auth/v1/.well-known/jwks.json`)
   These power `@supabase/server` in `server/src/lib/supabase.ts` (`resolveEnv`, `createContextClient`, `createAdminClient`, `verifyCredentials`).

---

## 3. Step-by-Step: Configure & Run the Backend Locally

### Step 1: Create Your `.env` File in Project Root (`d:\backups\sh\shprecasting\.env`)
Copy `.env.example` to `.env` and fill in your values:

```env
# Backend Server
PORT=5000
NODE_ENV=development
JWT_SECRET=replace-with-a-64-char-random-secret-key
ADMIN_EMAIL=admin@srihrishcement.com
ADMIN_PASSWORD=your-strong-admin-password
FRONTEND_ORIGIN=http://localhost:5173

# Supabase PostgreSQL Connection
DATABASE_URL=postgresql://postgres.<your-project-ref>:<YOUR-DB-PASSWORD>@aws-0-ap-south-1.pooler.supabase.com:5432/postgres
SUPABASE_URL=https://<your-project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Razorpay Payment Gateway (Live or Test Keys)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret

# SMTP Email (Gmail App Password or Brevo/Resend for Invoice & OTP emails)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=yourgmail@gmail.com
SMTP_PASS=your-16-digit-app-password
```

### Step 2: Install Dependencies & Start Backend + Frontend
Open two terminals (or run via PowerShell):

```powershell
# 1. Install frontend dependencies (if not done)
npm install

# 2. Install backend dependencies (if not done)
cd server
npm install
cd ..

# 3. Run the Backend API (http://localhost:5000)
npm run dev:server

# 4. In a second terminal, run the Frontend (http://localhost:5173)
npm run dev
```

### Step 3: Verify Supabase Live Connection
When `npm run dev:server` starts with `DATABASE_URL` set, you will see in the terminal:
```text
[Sri Hrish Backend] Running on http://localhost:5000
```
And in Supabase **Table Editor**, refresh and open `crm_live_state` — your live store state is automatically persisted in Supabase PostgreSQL every time Admin or Customers create/update orders, employees, factory piece-rate logs, offers, or expenses.

---

## 4. Step-by-Step: Live Backend & Frontend Deployment (Free Tier)

### A. Deploy Backend on Render (Free Web Service)
1. Push your updated code to GitHub (`git add .`, `git commit`, `git push`).
2. Sign in to [https://render.com](https://render.com) with GitHub.
3. Click **New + → Web Service** (or **Blueprint** using the included `render.yaml`).
4. Configure if manual:
   - **Root Directory:** `server`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
5. Add all Environment Variables (`DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `FRONTEND_ORIGIN`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `SMTP_*`).
6. Click **Deploy Web Service**. Your live API URL will be like `https://sri-hrish-api.onrender.com`.

### B. Deploy Frontend on Vercel or Cloudflare Pages (Free)
1. Sign in to [https://vercel.com](https://vercel.com) or [https://pages.cloudflare.com](https://pages.cloudflare.com).
2. Import your GitHub repository:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add Environment Variable:
   - `VITE_API_BASE_URL=https://sri-hrish-api.onrender.com`
4. Deploy and copy your live frontend URL (e.g. `https://srihrishcementworks.com`) back into Render's `FRONTEND_ORIGIN` variable so CORS allows live requests securely.
