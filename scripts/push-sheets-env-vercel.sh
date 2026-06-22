#!/usr/bin/env bash
# Push Google Sheets credentials to Vercel (run after sheets:create succeeds).
set -euo pipefail

KEY_FILE="${1:-/Users/chinmay/Downloads/hotel-subsidy-site-b97f66105586.json}"
SHEET_ID="${2:-}"

if [[ ! -f "$KEY_FILE" ]]; then
  echo "Key file not found: $KEY_FILE"
  exit 1
fi

cd "$(dirname "$0")/.."

EMAIL=$(python3 -c "import json; print(json.load(open('$KEY_FILE'))['client_email'])")
KEY_JSON=$(python3 -c "import json; print(json.dumps(json.load(open('$KEY_FILE'))))")

echo "Adding Vercel env vars for production..."

printf '%s' "$EMAIL" | npx vercel env add GOOGLE_SERVICE_ACCOUNT_EMAIL production --yes 2>/dev/null || \
  printf '%s' "$EMAIL" | npx vercel env add GOOGLE_SERVICE_ACCOUNT_EMAIL production

python3 -c "import json; print(json.load(open('$KEY_FILE'))['private_key'])" | \
  npx vercel env add GOOGLE_PRIVATE_KEY production

if [[ -n "$SHEET_ID" ]]; then
  printf '%s' "$SHEET_ID" | npx vercel env add GOOGLE_SHEET_ID production
fi

echo "✓ Vercel environment variables added."
echo "Run: npm run deploy:prod"
