# sh_cementworks

Sri Hrish Cement Works & Precasting - Modern Web Application

A modern, responsive, high-performance web platform built with React and Vite for Sri Hrish Cement Works (Tenkasi, Tamil Nadu), manufacturers and installers of precast compound walls, RCC well rings, and cement benches.

## Features
- **Modern Cinematic Hero**: Showcase of precast engineering excellence.
- **Product Catalog**: Readymade RCC compound walls, well rings, and benches with technical specs.
- **Interactive Project Portfolio**: Filterable gallery of 500+ completed projects across Tamil Nadu.
- **Trending Testimonial Carousel**: Verified client reviews with category filtering, trust metrics, and interactive controls.
- **Corporate Enquiry Desk**: Direct site estimate requests and consultation workflows.

## Tech Stack
- **Frontend**: React 19 + Vite 8 + Lucide React Icons (`/checkout` & `/admin` CRM included)
- **Backend API**: Node.js + TypeScript + Express (`server/`)
- **Database**: PostgreSQL (`supabase/migrations/001_initial_schema.sql`) with local JSON fallback for instant dev
- **Payments & PDFs**: Razorpay Checkout + HMAC Webhook verification + PDFKit automatic Customer Invoice PDFs

## Local Development
```bash
# 1. Install frontend & backend dependencies
npm install
npm --prefix server install

# 2. Start Backend CRM API (http://localhost:5000)
npm --prefix server run dev

# 3. Start Frontend Website (http://localhost:5173) in another terminal
npm run dev
```

- **Admin CRM URL**: `http://localhost:5173/admin`
- **Default Local Admin Credentials**: `admin@srihrishcementworks.com` / `ChangeMe123!` *(change in `.env` before going live)*

## Free Production Deployment
1. **Database**: Create a free **Supabase** project and run `supabase/migrations/001_initial_schema.sql` + `supabase/seed.sql`.
2. **Backend API**: Deploy `server/` on **Render Free Tier** using `render.yaml` and configure `.env` secrets (`DATABASE_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `JWT_SECRET`, `FRONTEND_URL`).
3. **Frontend**: Deploy root project on **Vercel** (`vercel.json` included) with `VITE_API_BASE_URL` and `VITE_RAZORPAY_KEY_ID`.
