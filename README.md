# Madarek Website

Arabic-first public website for Madarek, an education technology and creative-services business serving individual teachers in Egypt.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS 4
- MongoDB for early-access signups and Teacher Operations app requests
- Nodemailer + SMTP for notifications

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
- MONGODB_URI: MongoDB connection string (used by POST /api/requests and POST /api/early-access).
- MONGODB_DB: database name (defaults to `madarek`); both form collections use TTL indexes based on `expiresAt`.
- SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, MAIL_FROM, MADAREK_REQUEST_EMAIL: reserved for form email notifications. Notifications are currently paused; the form API routes do not send email until a verified sending domain is configured.

Teacher Operations requests are stored in MongoDB's `app_requests` collection. Early-access signups are stored in `early_access_signups`. Both collections set an `expiresAt` timestamp two years after submission and create a MongoDB TTL index for automatic expiry. Form email notifications are currently paused in both API routes until a verified sending domain is configured; submissions are saved to MongoDB and the API does not send the notification email at present. The internal [website data-flow documentation](https://github.com/Sief-Ali/madarek-business/blob/main/websites/madarek-website/data-handling-and-forms.md) records the current fields, consent, and retention behaviour.

## Routes
- /: landing page and early-access signup
- /services: service catalogue
- /services/[slug]: Coming Soon pages
- /teacher-operations: product showcase and app request form
- /about: about Madarek

The current product gallery is an explicitly labelled interface concept, not a screenshot of the shipped desktop app. Replace it with real application screenshots before public launch.

Configure environment variables in Vercel before enabling form submissions. Never commit credentials.
