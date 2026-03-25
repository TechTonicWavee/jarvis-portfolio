# JARVIS Portfolio — Priyanshu Raj

> A production-ready personal portfolio with a **JARVIS / Iron Man HUD** theme. Fully animated, responsive, and backend-powered.

---

## Quick Start

### Prerequisites
- **Node.js** v18+ — [nodejs.org](https://nodejs.org)
- A **Gmail account** with 2FA enabled (for contact form emails)

### 1. Install Dependencies

```bash
cd portfolio
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your real values:

| Variable | Description |
|---|---|
| `EMAIL_USER` | Your Gmail address |
| `EMAIL_PASS` | [Gmail App Password](https://myaccount.google.com/apppasswords) (not your login password) |
| `PORT` | Server port (default: 3000) |
| `FRONTEND_ORIGIN` | CORS allowed origin (use `*` for development) |

> **How to get a Gmail App Password:**  
> Google Account → Security → 2-Step Verification → App Passwords → Generate a new one for "Mail".

### 3. Add Your Resume

Place your PDF resume in the project root:
```
portfolio/
└── resume.pdf     ← Add this file!
```

### 4. Run the Server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Open **http://localhost:3000** in your browser.

---

## Features

| Feature | Details |
|---|---|
| 🚀 Boot Sequence | Full JARVIS system initialization overlay |
| ⚡ Arc Reactor | Animated SVG concentric glowing rings |
| 🌌 Particles | Canvas constellation field with mouse repulsion |
| ⬡ Hex Grid | Animated hexagonal circuit board overlay |
| ✍ Typing | Role text cycles through 5 job titles |
| 📊 Skill Bars | HUD progress bars animate on scroll |
| 🃏 Project Cards | 3D holographic flip cards on hover |
| 👁 Scroll Reveal | Staggered fade-in for all sections |
| 🖱 Custom Cursor | Glowing blue crosshair with hover expansion |
| 📡 Contact Form | POST /api/contact → email via Nodemailer |
| 📄 Resume Download | GET /api/resume → serves PDF |

---

## API Endpoints

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/contact` | Submit contact form (rate limited: 5/15min) |
| `GET` | `/api/resume` | Download resume PDF |
| `GET` | `/api/health` | Health check |

### POST `/api/contact`

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello Priyanshu!"
}
```

**Success response:**
```json
{ "success": true, "message": "Transmission successful." }
```

---

## Project Structure

```
portfolio/
├── index.html        — Complete frontend (all 10 sections)
├── style.css         — Full JARVIS HUD theme + responsive CSS
├── script.js         — All animations & JS logic
├── server.js         — Express backend
├── package.json      — Node.js dependencies
├── .env.example      — Environment variable template
├── .env              — Your secrets (DO NOT COMMIT)
├── resume.pdf        — Your PDF resume (add manually)
└── README.md         — This file
```

---

## Deployment

### Render / Railway / Fly.io

1. Push to GitHub (ensure `.env` is in `.gitignore`)
2. Connect your repo to the platform
3. Set environment variables in the dashboard
4. Set build command to `npm install`, start command to `npm start`

### VPS (Ubuntu)

```bash
git clone <your-repo>
cd portfolio
npm install
cp .env.example .env && nano .env
# Use pm2 for process management
npm install -g pm2
pm2 start server.js --name jarvis-portfolio
pm2 save
```

---

## License

MIT © 2026 Priyanshu Raj
