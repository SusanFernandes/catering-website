# Catering website (Next.js)

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Edit content
Everything (business name, phone, photos, videos, services, testimonials, cuisines) is in **`lib/site.ts`**.

- **Photos:** drop files into `public/images/` and reference them as `/images/file.jpg`.
- **Videos:** drop `.mp4` files into `public/videos/` (e.g. `wedding.mp4`), or set `youtubeId` on a video entry.

## Estimate form emails
Copy `.env.example` to `.env.local` and fill in SMTP details. Requests are emailed to `ESTIMATE_TO_EMAIL`
with the customer set as Reply-To. Without SMTP settings, requests are printed to the server console.

For Gmail: enable 2-step verification, create an App Password, and use it as `SMTP_PASS`.

## Deploy
Push to GitHub and import into Vercel; add the same env variables in the Vercel project settings.
