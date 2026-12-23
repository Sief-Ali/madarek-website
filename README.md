# Madarek Website

Arabic-first public website for Madarek, an education technology and creative-services business serving individual teachers in Egypt.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS 4
- MongoDB for Teacher Operations app requests only
- Nodemailer + SMTP for notifications

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
- MONGODB_URI: MongoDB connection string (only used by POST /api/requests).
- MONGODB_DB: database name (defaults to madarek).
- SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD: outgoing email transport.
- MAIL_FROM: verified sender address.
- MADAREK_REQUEST_EMAIL: inbox that receives form submissions.

Teacher Operations requests are stored in MongoDB's app_requests collection and sent as one formatted email. If email delivery fails after storage, the form reports that the request was saved to avoid duplicate submissions. Early-access signups are emailed only and are not stored in MongoDB.

## Routes
- /: landing page and early-access signup
- /services: service catalogue
- /services/[slug]: Coming Soon pages
- /teacher-operations: product showcase and app request form
- /about: about Madarek

The current product gallery is an explicitly labelled interface concept, not a screenshot of the shipped desktop app. Replace it with real application screenshots before public launch.

Configure environment variables in Vercel before enabling form submissions. Never commit credentials.
