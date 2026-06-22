#!/usr/bin/env bash
# Push Google Search Console verification token to Vercel production.
# Usage: ./scripts/push-gsc-env-vercel.sh YOUR_VERIFICATION_TOKEN
set -euo pipefail

TOKEN="${1:-}"

if [[ -z "$TOKEN" ]]; then
  echo "Usage: $0 <google-site-verification-content>"
  echo "Get the token from Search Console → Settings → Ownership verification → HTML tag"
  exit 1
fi

cd "$(dirname "$0")/.."

echo "Adding VITE_GOOGLE_SITE_VERIFICATION to Vercel production…"
printf '%s' "$TOKEN" | npx vercel env add VITE_GOOGLE_SITE_VERIFICATION production --yes 2>/dev/null || \
  printf '%s' "$TOKEN" | npx vercel env add VITE_GOOGLE_SITE_VERIFICATION production

echo "✓ Done. Redeploy for the meta tag to appear: npm run deploy:prod"
