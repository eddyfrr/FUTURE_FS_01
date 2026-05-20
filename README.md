# FUTURE_FS_01  Personal Professional Portfolio Website

> Task 1 submission for the **Future Interns  Full Stack Web Development** internship.

A live, responsive personal portfolio built with **React + Vite + Tailwind CSS** on the frontend and a small **Node.js + Express + Nodemailer** backend that powers the contact form.

---

## Features

- Interactive resume & portfolio sections (Hero, About, Skills, Projects, Resume, Contact)
- Working contact form with email notifications (Nodemailer)
- SEO-friendly: meta tags, Open Graph, Twitter cards, JSON-LD structured data
- Mobile-first responsive layout with Tailwind CSS
- Smooth animations via Framer Motion
- Rate-limited and validated `/api/contact` endpoint

## Tech Stack

| Layer    | Tech                                          |
| -------- | --------------------------------------------- |
| Frontend | React 19, Vite, Tailwind CSS, Framer Motion   |
| Backend  | Node.js, Express 5, Nodemailer                |
| Tooling  | react-helmet-async, react-icons, express-rate-limit |

## Project Structure

```
FUTURE_FS_01/
 client/              # Vite + React + Tailwind frontend
    src/
       components/  # Navbar, Hero, About, Skills, Projects, Resume, Contact, Footer
       data/        # Single source of truth for profile, skills, projects
       App.jsx
       main.jsx
    index.html       # SEO meta tags
 server/              # Express backend (contact form API)
    src/
       routes/contact.js
       lib/mailer.js
       index.js
    .env.example
 README.md
```

## Getting Started

### 1. Backend

```bash
cd server
cp .env.example .env   # then fill in SMTP credentials (Gmail App Password works)
npm install
npm run dev            # http://localhost:5050
```

If SMTP env vars are not set, the backend falls back to a JSON transport (emails are logged to the console instead of sent  great for local development).

### 2. Frontend

```bash
cd client
npm install
npm run dev            # http://localhost:5173
```

The Vite dev server proxies `/api/*` to `http://localhost:5050` automatically.

### 3. Production build

```bash
cd client && npm run build      # outputs dist/
cd ../server && npm start
```

## Deployment

- **Frontend**  Deploy `client/dist` to Vercel, Netlify or GitHub Pages.
- **Backend**  Deploy `server/` to Render, Railway, Fly.io or any Node host. Set the SMTP env vars and `CLIENT_ORIGIN` to your production frontend URL.

## Configuration

Edit `client/src/data/portfolio.js` to update:

- Name, title, tagline, email
- Social links (GitHub, LinkedIn, Twitter)
- Skills, projects, experience timeline

Drop your resume PDF into `client/public/resume.pdf` so the **Download Resume** button works.

## API

`POST /api/contact`

```json
{ "name": "Jane Doe", "email": "jane@example.com", "message": "Hello!" }
```

Returns `200 { ok: true }` on success or `400 { error: "..." }` on validation failure.

`GET /api/health`  uptime check.

## Submission

- Track code: **FS**
- Repository name: `FUTURE_FS_01`
- Submitted via the official Future Interns Task Submission Portal.

## Author

**Edmund Rwegasira**  Full Stack Web Development Intern @ Future Interns
