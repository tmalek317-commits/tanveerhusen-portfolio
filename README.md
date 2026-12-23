# Tanveerhusen Malek – Portfolio

Portfolio of Tanveerhusen Malek, PHP / Laravel Backend Developer.

Live site: https://tanveerhusen-portfolio.vercel.app/

## Tech

React 19, TypeScript, Vite, Tailwind CSS 4, GSAP, and a small Express + Nodemailer API for the contact form.

## Run locally

```bash
npm install
cp .env.example .env   # fill in your SMTP settings
npm run dev            # site on http://localhost:5173 and the contact form API on http://localhost:3001
```

On Vercel the form uses `api/send-email.js`, which needs the same variables as `.env.example` (except `PORT`) under Settings → Environment Variables. If the email API is down, the form falls back to FormSubmit.

## Other commands

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Updating content

- Text, skills, projects and experience: `src/data/portfolioData.ts`
- Resume behind the "Download Resume" button: replace `public/Tanveerhusen-Malek-Resume.pdf`, keeping the file name
- Link preview image: `public/og-image.png` (1200 × 630)

Never commit `.env`.
