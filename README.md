# 🌿 EcoAudit — Community Waste Logger

A community-driven web application to log and audit waste disposal with **verified geolocation** (anti-fraud). Built with **Next.js 14**, **TypeScript**, **Tailwind CSS v4**, and **MongoDB Atlas**.

---

## ✨ Features

- 📝 **Log Waste** — Select category & enter weight
- 📍 **Anti-Fraud Geolocation** — Browser GPS auto-captures coordinates; no manual input allowed
- 🔒 **Server-side Validation** — API rejects entries without valid lat/lng
- 📊 **Live Dashboard** — All logs displayed with coordinates and timestamps
- 📈 **Live Totals** — Per-category and grand total aggregated metrics
- 🗄️ **MongoDB Atlas** — Real cloud database persistence
- 🚀 **Deployed on Vercel**

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | MongoDB Atlas (Mongoose ODM) |
| Deployment | Vercel |

---

## 🚀 Local Setup

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/ecoaudit.git
cd ecoaudit
npm install
```

### 2. MongoDB Atlas Setup

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) → Create free **M0** cluster
2. **Database Access** → Add user with read/write permissions
3. **Network Access** → Allow `0.0.0.0/0`
4. **Connect → Drivers** → Copy connection string

### 3. Configure Environment

```bash
cp .env.local.example .env.local
# Edit .env.local and paste your MONGODB_URI
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deploy to Vercel

```bash
git init
git add .
git commit -m "feat: initial EcoAudit build"
git remote add origin https://github.com/YOUR_USERNAME/ecoaudit.git
git push -u origin main
```

1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo
2. Add environment variable: `MONGODB_URI = <your connection string>`
3. Click **Deploy** → get your live URL 🎉

Every `git push` to `main` auto-redeploys.

---

## 📁 Project Structure

```
ecoaudit/
├── app/
│   ├── api/logs/route.ts   # GET + POST API routes
│   ├── globals.css         # Tailwind v4 theme
│   ├── layout.tsx
│   └── page.tsx            # Main page
├── components/
│   ├── LogForm.tsx         # Waste log form
│   ├── Dashboard.tsx       # Log feed + refresh
│   ├── LogCard.tsx         # Single entry card
│   └── MetricsBar.tsx      # Aggregated metrics
└── lib/
    ├── mongodb.ts          # DB connection singleton
    ├── models/WasteLog.ts  # Mongoose schema
    └── types.ts            # Shared TS types
```

---

## 🔒 Anti-Fraud Design

1. No text input for location anywhere in the UI
2. `navigator.geolocation.getCurrentPosition()` called on submit — blocks if denied
3. API route validates `lat` and `lng` are present and numeric — rejects otherwise
