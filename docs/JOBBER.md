# Jobber request form

Public quotes on `/request-quote` go to the owner’s Jobber account. This site does not store quote submissions.

## Setup

1. In Jobber: **Settings → Requests and Bookings**.
2. Hover the form → **More actions → Share links**.
3. **Copy code** (HTML iframe) and/or **Copy link**.
4. Set in `.env.local` / Vercel:

```bash
NEXT_PUBLIC_JOBBER_EMBED_SRC=<iframe src URL, or paste the full Copy code HTML>
NEXT_PUBLIC_JOBBER_REQUEST_URL=<optional Client Hub request URL>
```

Restart `npm run dev` after changing env.

The quote page shows the instant quote widget unless `YARDQUOTE_WIDGET_ENABLED=false`. With the widget off and a Jobber embed URL set, the page shows that Jobber form. There is no demo preview form.

## Two forms — do not duplicate

| Path | Use | Destination |
|------|-----|-------------|
| `/request-quote` | Lawn work quotes | YardQuote widget and/or Jobber iframe (env) |
| `/pet-waste-cleanup` | Pet waste (2× and 3× weekly) | Two Jobber embeds: `5447637` (2×), `5447691` (3×) in `src/config/jobber-pet-waste.ts` |
| `/services/lawn-mowing` | Weekly mowing | Jobber embed `5447812` (`METRO_MOW_WEEKLY_MOWING_JOBBER`) |
| `/contact` | Questions / talk with the owner | Custom contact form by default; Jobber embed when `NEXT_PUBLIC_JOBBER_WORK_REQUEST_EMBED_PUBLIC=true` |

Set `NEXT_PUBLIC_JOBBER_WORK_REQUEST_EMBED_PUBLIC=true` in Vercel to show inline Jobber forms on `/contact` and `/pet-waste-cleanup` again (`METRO_MOW_*` in `src/config/jobber-pet-waste.ts`).

Do not POST quote requests to `/api/contact` or `/api/estimate`. Jobber iframe conversions are **not** assumed in site UTM tracking until verified.
