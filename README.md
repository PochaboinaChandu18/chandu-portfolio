# Chandu Pochaboina - Professional Portfolio Website

A modern, responsive, professional portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion with **production-ready server-side authentication** using PostgreSQL.

## Features

- **Modern Dark Tech Design**: Deep navy/black background with electric blue and purple accents
- **Glassmorphism Effects**: Professional glass-like cards with subtle glowing borders
- **Smooth Animations**: Framer Motion powered transitions and scroll animations
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- **Admin Dashboard**: Private `/admin` route with **secure server-side authentication**
- **Persistent Storage**: PostgreSQL database for admin credentials, portfolio data, and resume files
- **Resume Management**: Upload, download, and replace resume PDFs via admin dashboard
- **SEO Optimized**: Meta tags, semantic HTML, and performance optimizations

## Sections

1. **Hero** - Profile photo area, intro, CTA buttons, social links
2. **About Me** - Personal introduction and key skills
3. **Education** - B.Tech CSE at JNTUH with coursework
4. **Technical Skills** - 5 categories with icons and tags
5. **Projects** - 3 project cards with features and tech stack
6. **Certifications** - 6 professional certifications
7. **Areas of Interest** - 6 interest areas with icons
8. **Career Objective** - Professional goal statement
9. **Contact** - Contact info and functional contact form
10. **Resume** - Download resume, admin can upload/replace via dashboard

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, CSS Variables
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation
- **Backend**: Node.js, Express, JWT, bcryptjs
- **Session Management**: express-session with PostgreSQL store (connect-pg-simple)
- **Database**: PostgreSQL (required for production)
- **Validation**: Zod schemas
- **File Upload**: Multer (memory storage for database)
- **Hosting**: Vercel (frontend), Render (backend), Neon (PostgreSQL)

---

## 🚀 Quick Start (Local Development)

### Prerequisites

- Node.js 18+
- npm or yarn
- **PostgreSQL 14+** (local or Docker)

### 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd chandu-portfolio

# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..
```

### 2. Environment Configuration

**You MUST configure all variables in `server/.env` before starting - no defaults are provided.**

```bash
# Copy environment templates
cp .env.example .env.local
cp server/.env.example server/.env
```

**Edit `server/.env` with your values:**

```env
# Database (REQUIRED)
# For local: postgresql://postgres:password@localhost:5432/portfolio
# For Docker: postgresql://postgres:password@postgres:5432/portfolio
DATABASE_URL=postgresql://postgres:password@localhost:5432/portfolio

# Auth secrets (REQUIRED - generate unique values)
# Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
SESSION_SECRET=your_32_char_hex_string_here
JWT_SECRET=your_32_char_hex_string_here

# Admin credentials (REQUIRED)
ADMIN_EMAIL=pochaboinac@gmail.com
ADMIN_PASSWORD=your_strong_password_min_8_chars

# Frontend URL (REQUIRED - exact match)
FRONTEND_URL=http://localhost:3000

# Server settings
PORT=3001
NODE_ENV=development
```

**Frontend environment (`.env.local`):**
```env
VITE_API_URL=http://localhost:3001/api
```

### 3. Database Setup

```bash
# Option A: Local PostgreSQL
createdb portfolio

# Option B: Docker PostgreSQL (if you don't have local Postgres)
docker run -d \
  --name postgres \
  -e POSTGRES_DB=portfolio \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  postgres:15-alpine

# 4. Run database migrations & seed
cd server && npm run db:setup && cd ..

# 5. Start both servers
npm run dev:full

# Or separately:
# Terminal 1: npm run dev (frontend on :3000)
# Terminal 2: npm run server (backend on :3001)
```

### 6. Verify Setup

```bash
# Health check
curl http://localhost:3001/api/health

# Login test
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"pochaboinac@gmail.com","password":"your_password"}'

# Portfolio data
curl http://localhost:3001/api/portfolio
```

**Access:**
- Frontend: http://localhost:3000
- Admin Dashboard: http://localhost:3000/admin
- Backend API: http://localhost:3001/api

---

## 🌐 Production Deployment (Free Tiers)

### Architecture Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Vercel        │     │   Render        │     │   Neon          │
│   (Frontend)    │────▶│   (Backend)     │────▶│   (PostgreSQL)  │
│   Free Tier     │     │   Free Tier     │     │   Free Tier     │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### 1. Database: Neon (Free PostgreSQL)

1. **Create account** at [neon.tech](https://neon.tech)
2. **Create a project** named `chandu-portfolio`
3. **Copy the connection string** (looks like):
   ```
   postgresql://user:password@ep-xxx.us-east-1.aws.neon.tech/portfolio?sslmode=require
   ```
3. **Save this for backend config**

### 2. Backend: Render (Free Web Service)

1. **Create account** at [render.com](https://render.com)
2. **New Web Service** → Connect your GitHub repo
3. **Settings:**
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. **Environment Variables** (add all):
   ```
   DATABASE_URL=<your-neon-connection-string>
   SESSION_SECRET=<generate-with-node-crypto>
   JWT_SECRET=<generate-with-node-crypto>
   ADMIN_EMAIL=pochaboinac@gmail.com
   ADMIN_PASSWORD=<strong-password>
   FRONTEND_URL=https://your-vercel-app.vercel.app
   PORT=10000
   NODE_ENV=production
   ```
   **Generate secrets:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
5. **Deploy** - Render will build and start the service
6. **Run migrations once** (in Render Shell):
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

### 3. Frontend: Vercel (Free)

1. **Create account** at [vercel.com](https://vercel.com)
2. **Import Project** from GitHub
3. **Framework Preset**: Vite
4. **Root Directory**: `.` (root)
5. **Build Command**: `npm run build`
6. **Output Directory**: `dist`
7. **Environment Variables:**
   ```
   VITE_API_URL=https://your-render-service.onrender.com/api
   ```
8. **Deploy**

### 4. Update CORS

After Vercel deployment, update Render backend `FRONTEND_URL`:
```
FRONTEND_URL=https://your-vercel-app.vercel.app
```
Then redeploy backend.

### 5. Verify Production

- ✅ Frontend loads at `https://your-app.vercel.app`
- ✅ Admin login at `https://your-app.vercel.app/admin`
- ✅ Resume download works
- ✅ Admin dashboard saves to database

---

## 🔧 Project Structure

```
chandu-portfolio/
├── src/
│   ├── components/
│   │   ├── layout/          # Navigation, Footer
│   │   ├── sections/        # All page sections
│   │   └── ui/              # Reusable UI components
│   ├── pages/
│   │   └── admin/           # Admin dashboard (frontend)
│   ├── routes/              # App routing
│   ├── lib/                 # Utility functions & API context
│   ├── types/               # TypeScript types
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles & Tailwind
├── server/
│   ├── index.js             # Express server with JWT auth
│   ├── package.json         # Backend dependencies
│   ├── .env.example         # Backend env template
│   └── db/
│       ├── pool.js          # PostgreSQL connection pool
│       ├── migrate.js       # Database migrations
│       ├── seed.js          # Database seeding
│       └── resume.js        # Resume file management
├── .env.example             # Frontend env template
├── package.json             # Frontend dependencies
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🔐 Security Features

- **No hardcoded credentials** in frontend code
- **Password hashing** with bcryptjs (12 rounds)
- **JWT tokens** for stateless authentication (24h expiry)
- **Secure HTTP-only cookies** for session management
- **PostgreSQL-backed sessions** (connect-pg-simple) for production persistence
- **Rate limiting** on auth endpoints (5 attempts per 15 min per IP)
- **Input validation** with Zod schemas on all endpoints
- **Helmet.js** for security headers (HSTS in production)
- **CORS** configured for explicit frontend URL only
- **Session fixation protection** via session regeneration on login
- **Timing attack prevention** for password comparison
- **File upload validation** (PDF only, 10MB max)

---

## 📝 Admin Dashboard Features

Access at `/admin` with credentials from `server/.env`:

| Section | Capabilities |
|---------|-------------|
| **Profile** | Name, title, bio, email, GitHub, LinkedIn |
| **Education** | Degree, field, institution, CGPA, dates, coursework |
| **Skills** | Add/edit/delete categories & skills |
| **Projects** | Full CRUD with features & tech stack |
| **Certifications** | Add/edit/delete with issuer & year |
| **Areas of Interest** | Manage interest tags |
| **Career Objective** | Edit objective statement |
| **Resume** | Upload/replace PDF (10MB max), download, delete |

All changes **persist to PostgreSQL** and appear immediately on the public portfolio.

---

## 📦 Resume Management

- **Storage**: PostgreSQL `BYTEA` column (suitable for files ≤ 10MB)
- **Upload**: Admin only, via `/admin` → Resume tab
- **Download**: Public endpoint at `/api/resume`
- **Metadata**: Public endpoint at `/api/resume/meta`
- **Replace**: Upload new file to replace existing
- **Delete**: Admin only, with confirmation

---

## 🐳 Docker Deployment (Optional)

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: portfolio
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build:
      context: .
      dockerfile: server/Dockerfile
    environment:
      - DATABASE_URL=postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/portfolio
      - SESSION_SECRET=${SESSION_SECRET}
      - JWT_SECRET=${JWT_SECRET}
      - ADMIN_EMAIL=${ADMIN_EMAIL}
      - ADMIN_PASSWORD=${ADMIN_PASSWORD}
      - FRONTEND_URL=https://your-domain.com
      - NODE_ENV=production
    ports:
      - "3001:3001"
    depends_on:
      - postgres

  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

---

## 🔧 Local Testing Commands

### Full API Test Script

Create `test-api.sh`:
```bash
#!/bin/bash
set -e

API="http://localhost:3001/api"
COOKIES="cookies.txt"
EMAIL="pochaboinac@gmail.com"
PASS="your_password"

echo "🧪 Testing API endpoints..."

# Health
echo "1. Health check..."
curl -s "$API/health" | jq .

# Login
echo "2. Login..."
curl -s -X POST "$API/auth/login" \
  -H "Content-Type: application/json" \
  -c "$COOKIES" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"$PASS\"}" | jq .

# Auth status
echo "3. Auth status..."
curl -s -b "$COOKIES" "$API/auth/me" | jq .

# Portfolio (public)
echo "4. Portfolio data..."
curl -s "$API/portfolio" | jq .

# Resume metadata
echo "5. Resume metadata..."
curl -s "$API/resume/meta" | jq .

# Logout
echo "6. Logout..."
curl -s -X POST "$API/auth/logout" -b "$COOKIES" | jq .

echo "✅ All tests passed!"
```

Run: `chmod +x test-api.sh && ./test-api.sh`

---

## 🔐 GitHub Setup

### 1. Initialize & Push

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Chandu Portfolio with secure admin dashboard"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/chandu-portfolio.git

# Push
git push -u origin main
```

### 2. GitHub Secrets (for CI/CD)

In GitHub repo settings → Secrets and variables → Actions, add:

| Secret | Value |
|--------|-------|
| `RENDER_API_KEY` | From Render dashboard |
| `VERCEL_TOKEN` | From Vercel account settings |
| `VERCEL_ORG_ID` | From Vercel project settings |
| `VERCEL_PROJECT_ID` | From Vercel project settings |
| `NEON_API_KEY` | From Neon console (optional) |

---

## 📋 Production Checklist

- [ ] PostgreSQL database provisioned (Neon)
- [ ] Backend deployed (Render) with all env vars
- [ ] Database migrations run: `npm run db:migrate`
- [ ] Database seeded: `npm run db:seed` (run once)
- [ ] Frontend deployed (Vercel) with `VITE_API_URL`
- [ ] Backend `FRONTEND_URL` updated to Vercel URL
- [ ] HTTPS working on both frontend and backend
- [ ] Admin login works at `/admin`
- [ ] Resume upload/download works
- [ ] Portfolio data persists after server restart
- [ ] `.env` files NOT committed to GitHub

---

## 🎨 Customization

### Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  dark: {
    900: '#0a0e1a',
    800: '#0f1623',
    700: '#162032',
    600: '#1a273c',
  },
  primary: { 500: '#3b82f6' },  // Electric blue
  accent: { 500: '#8b5cf6' },   // Purple
}
```

### Content

All portfolio content is managed via the admin dashboard at `/admin` or fetched from the backend API. The frontend gracefully falls back to default data if the API is unavailable.

---

## 📄 License

MIT License - feel free to use for your own portfolio!

---

Built with ❤️ for Chandu Pochaboina