# Reusable Next.js Website Starter Template

This project is a reusable website starter template built with Next.js, Tailwind CSS, Supabase, and Vercel-friendly deployment patterns.

EVs Driving Academy Ltd is the first completed example client built from this template. The goal is to keep the EVs website working while making the project easier to duplicate, rebrand, and redeploy for future client websites.

## Where Client Content Lives

Client-specific business details should live in:

```text
lib/site-config.ts
```

Use this file for:

- Business name
- Short name
- Tagline and description
- Production and preview URLs
- Phone, WhatsApp, and email
- Social links
- Booking provider and booking URL
- Logo path
- Navigation links

Use `lib/site-config.example.ts` as the clean generic starter for future clients.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

Create `.env.local` from `.env.local.example`.

Common variables:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Never commit service role keys, database passwords, JWT secrets, or private platform tokens.

## Deploy To Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add required environment variables in Vercel.
4. Deploy.
5. Connect the client’s custom domain in Vercel.
6. Update `lib/site-config.ts` with the production URL.

## Documentation

Reusable setup and handoff docs live in:

```text
docs/
```

Reusable Codex prompts live in:

```text
prompts/
```

Example client notes live in:

```text
examples/
```

## Starting A New Client Site

1. Duplicate this repo.
2. Replace `lib/site-config.ts` with client details.
3. Replace logo and images.
4. Review homepage copy, reviews, services, and CTAs.
5. Confirm all links work.
6. Run `npm run typecheck` and `npm run build`.
7. Deploy to Vercel.
8. Connect the custom domain after final client approval.

