# 247ROI Infrastructure Blueprint

Conversion-optimized audit app for **get247roi.com**. Prospects run a free infrastructure blueprint; clients get the Command Center at `/portal`.

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Marketing landing |
| `/audit` | Free audit flow (gate → scan → report) |
| `/audit?s=demo-rep-247roi` | Rep mode (skip heavy gate) |
| `/report/[id]` | Full blueprint results |
| `/portal` | $99/mo client Command Center preview |

## Stack

- Next.js 15 · TypeScript · Tailwind CSS 4
- Supabase (sessions, leads, reports, rate limits)
- Athena (`athena_bot_bot_bot`) orchestrator via webhook
- Real URL audit engine (HTML parse + optional PageSpeed API)

## Setup

### 1. Supabase

Run the migration in Supabase SQL Editor:

```bash
# File: supabase/migrations/001_initial_schema.sql
```

### 2. Environment

Copy `.env.example` → `.env.local` and set keys in **Vercel → Settings → Environment Variables**:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only — never `NEXT_PUBLIC_`)

### 3. Athena

Point `ATHENA_WEBHOOK_URL` to your Athena bot. It receives:

```json
{
  "action": "run_infrastructure_blueprint",
  "bot": "athena_bot_bot_bot",
  "sessionId": "...",
  "businessName": "...",
  "websiteUrl": "...",
  "zipCode": "...",
  "callbackUrl": "https://get247roi.com/api/webhooks/athena"
}
```

Athena POSTs enriched report JSON back to the callback URL.

### 4. Deploy

Push to `main` — Vercel auto-deploys from GitHub.

Map `get247roi.com` to this Vercel project. Marketing site can proxy `/audit` to this app or replace homepage over time.

## Sales flow

1. **Cold call / social** → `get247roi.com/audit`
2. **Gate** captures lead (name, phone, email)
3. **Real audit** on their URL
4. **Report** shows 4 plain scores + 2-package rec (Foundation + biggest opportunity)
5. **Meet** → rep link or live walkthrough → close $99 Foundation
6. **Portal** → post-sale monitoring + locked upsells

## Contact CTAs

Default phone: **(917) 572-7734** — update in `src/lib/config.ts`
