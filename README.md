# Hotel Subsidy Solutions

SEO-optimized advisory site for [hotelsubsidysolutions.com](https://www.hotelsubsidysolutions.com) — helping hotel developers claim incentives under the **Maharashtra Tourism Policy 2024**.

## Features

- 24 prerendered SEO pages with unique URLs and meta tags
- Policy-accurate content based on MTP 2024 (GR TDS-2022/09/CR 542/Tourism-4)
- Incentive calculator with zone-wise estimates (A, B, C, STZ)
- JSON-LD structured data (Organization, FAQ, HowTo, Article, Breadcrumbs)
- `sitemap.xml`, `robots.txt`, `feed.xml`, and `llms.txt` for search and AI crawlers
- Post-build prerender for crawler-friendly static HTML

## Pages

| URL | Purpose |
|-----|---------|
| `/` | Home |
| `/maharashtra-tourism-policy-2024` | Full policy guide |
| `/hotel-subsidy-calculator` | Incentive calculator |
| `/fsi-waiver-hotels-maharashtra` | Additional FSI guide |
| `/stamp-duty-exemption-tourism` | Stamp duty exemption |
| `/capital-investment-subsidy-hotels` | Capital subsidy |
| `/sgst-refund-hotels-maharashtra` | SGST reimbursement |
| `/how-to-apply-mtdc-subsidy` | Application process |
| `/tourism-zones-maharashtra` | Zone comparison |
| `/cities` + 5 city guides | Mumbai, Pune, Nashik, Nagpur, Konkan |
| `/blog` + 6 articles | Policy analysis and how-to guides |
| `/faq` | FAQ with schema markup |
| `/about` | Advisory credentials |

## Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Build & Deploy

```bash
npm run build
npm run deploy:prod   # build + Vercel production deploy
```

Deploy the `dist/` folder. SPA routing is configured via `public/_redirects` (Netlify) and Vercel static output.

## Environment

| Variable | Description |
|----------|-------------|
| `VITE_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag verification token |
| `VITE_INTAKE_API_URL` | Intake form API endpoint (default `/api/intake`) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account for Sheets intake (server) |
| `GOOGLE_PRIVATE_KEY` | Service account private key (server) |
| `GOOGLE_SHEET_ID` | Google Sheet ID for intake submissions |

## Google Search Console setup

After deploy, connect Search Console so Google can index all 24 pages:

1. Open [Google Search Console](https://search.google.com/search-console) → **Add property** → URL prefix `https://www.hotelsubsidysolutions.com`
2. Choose **HTML tag** verification → copy the `content="..."` value
3. Add to `.env` and Vercel:
   ```bash
   # .env
   VITE_GOOGLE_SITE_VERIFICATION=your_token_here

   # Or push to Vercel directly:
   ./scripts/push-gsc-env-vercel.sh your_token_here
   npm run deploy:prod
   ```
4. In Search Console → **Sitemaps** → submit `https://www.hotelsubsidysolutions.com/sitemap.xml`
5. **URL inspection** → request indexing for priority pages:
   - `/`
   - `/maharashtra-tourism-policy-2024`
   - `/hotel-subsidy-calculator`
   - `/fsi-waiver-hotels-maharashtra`
   - `/stamp-duty-exemption-tourism`
   - `/hotel-subsidy-mumbai`

### Keywords to track in GSC (Performance report)

- `hotel subsidy maharashtra`
- `maharashtra tourism policy 2024`
- `stamp duty exemption hotel maharashtra`
- `hotel subsidy calculator maharashtra`
- `hotel subsidy mumbai`

## Off-site authority (manual)

Search rankings also depend on backlinks and brand mentions. Prioritize:

- List on Maharashtra hospitality / real-estate directories
- Publish LinkedIn articles linking to city guides and the calculator
- Guest posts on hotel development and tourism investment blogs
- Ensure consistent NAP (name, phone `7744977447`) across listings

## Policy reference

- [Maharashtra Tourism Policy 2024 (PDF)](https://maharashtratourism.gov.in/wp-content/uploads/2024/11/Maharashtra-Tourism-Policy-2024_English.pdf)
- Notified: 18 July 2024 · Valid until: 17 July 2034
- Nodal agency: Directorate of Tourism, Government of Maharashtra
