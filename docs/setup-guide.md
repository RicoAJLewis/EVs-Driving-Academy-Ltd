# Setup Guide

Use this guide when creating a new client website from this template.

## Install Dependencies

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

Create:

```text
.env.local
```

Use `.env.local.example` as a starting point.

Common variables:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Only use public Supabase values in the browser. Do not expose service role keys.

## Connect Supabase

If the client site needs auth, admin features, reviews, academy videos, or messaging:

1. Create a Supabase project.
2. Add the Supabase URL and anon key to `.env.local`.
3. Add the same variables to Vercel.
4. Run required SQL migrations from `supabase/migrations`.
5. Configure Supabase Auth redirect URLs for local and production domains.

## Update Client Details

Edit:

```text
lib/site-config.ts
```

Update:

- Business name
- Short name
- Tagline
- Description
- Production URL
- Preview URL
- Phone, WhatsApp, and email
- Booking provider and booking URL
- Social media links
- Logo path
- Navigation

## Replace Logo

Add the new logo to:

```text
public/images/logo/
```

Then update:

```text
siteConfig.branding.logo
```

## Deploy To Vercel

1. Push the repo to GitHub.
2. Import the repo into Vercel.
3. Add environment variables.
4. Deploy.
5. Test the deployment URL.
6. Connect the custom domain after approval.

## Connect A Custom Domain

1. Add the domain in Vercel.
2. Follow Vercel’s DNS instructions.
3. Confirm SSL is active.
4. Update `siteConfig.urls.production`.
5. Confirm Supabase Auth redirect URLs include the custom domain.

