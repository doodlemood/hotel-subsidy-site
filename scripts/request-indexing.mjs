#!/usr/bin/env node
/**
 * Request Google indexing via the Web Search Indexing API.
 *
 * One-time setup:
 * 1. Google Cloud Console → enable "Web Search Indexing API"
 * 2. Search Console → Settings → Users → Add your service account email as Owner
 * 3. Set GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY (same as Sheets intake)
 *
 * Usage:
 *   node scripts/request-indexing.mjs --tier=1          # 20 priority URLs
 *   node scripts/request-indexing.mjs --tier=2          # tier 1 + state/apply/guides
 *   node scripts/request-indexing.mjs --all             # all 107 prerender routes
 *   node scripts/request-indexing.mjs --tier=1 --dry-run
 *   node scripts/request-indexing.mjs --list --tier=1   # print URLs only
 */
import { google } from 'googleapis';
import { getTierUrls } from './indexing-priority-urls.mjs';

const SITE = 'https://www.hotelsubsidysolutions.com';

function parseArgs() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const listOnly = args.includes('--list');
  const all = args.includes('--all');
  const tierArg = args.find((a) => a.startsWith('--tier='));
  const tier = all ? 'all' : tierArg ? Number(tierArg.split('=')[1]) : 1;
  const delayMs = Number(args.find((a) => a.startsWith('--delay='))?.split('=')[1] ?? 1200);
  return { dryRun, listOnly, tier, delayMs };
}

function parseServiceAccount() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  }
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!email || !privateKey) return null;
  return { client_email: email, private_key: privateKey };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const { dryRun, listOnly, tier, delayMs } = parseArgs();
  const urls =
    tier === 'all' ? getTierUrls('all') : tier === 2 ? getTierUrls(2) : getTierUrls(1);

  console.log(`\nIndexing batch: ${urls.length} URLs (tier=${tier === 'all' ? 'all' : tier})`);
  console.log(`Site: ${SITE}\n`);

  if (listOnly) {
    urls.forEach((u) => console.log(u));
    return;
  }

  const credentials = parseServiceAccount();
  if (!credentials && !dryRun) {
    console.error(`Missing Google credentials. Set in .env or Vercel:
  GOOGLE_SERVICE_ACCOUNT_EMAIL=...
  GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n..."

Then in Search Console (https://www.hotelsubsidysolutions.com):
  Settings → Users and permissions → Add user → ${process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ?? '<service-account>@...iam.gserviceaccount.com'} as Owner

Enable "Web Search Indexing API" in Google Cloud Console for the same project.

Or use --dry-run / --list to preview URLs for manual GSC inspection.
`);
    process.exit(1);
  }

  const auth = new google.auth.GoogleAuth({
    credentials: credentials ?? { client_email: 'dry-run@example.com', private_key: 'dry-run' },
    scopes: ['https://www.googleapis.com/auth/indexing'],
  });

  const indexing = google.indexing({ version: 'v3', auth });
  let ok = 0;
  let fail = 0;

  for (const url of urls) {
    if (dryRun) {
      console.log(`[dry-run] URL_UPDATED → ${url}`);
      ok++;
      continue;
    }

    try {
      const res = await indexing.urlNotifications.publish({
        requestBody: { url, type: 'URL_UPDATED' },
      });
      console.log(`✓ ${url} → ${res.status}`);
      ok++;
    } catch (err) {
      const msg = err.response?.data?.error?.message ?? err.message;
      console.error(`✗ ${url} → ${msg}`);
      fail++;
      if (msg.includes('Permission') || msg.includes('403')) {
        console.error(`
  Fix: Add the service account as Owner in Search Console for ${SITE}
  Cloud Console: enable Web Search Indexing API
`);
        break;
      }
    }

    await sleep(delayMs);
  }

  console.log(`\nDone: ${ok} submitted, ${fail} failed`);
  if (!dryRun && ok > 0) {
    console.log(`
Next in Search Console:
  1. Sitemaps → submit https://www.hotelsubsidysolutions.com/sitemap.xml (if not already)
  2. Pages → check "Indexed" count over next 3–7 days
  3. URL inspection → spot-check 2–3 URLs from tier 1
`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
