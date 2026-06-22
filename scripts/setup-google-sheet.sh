#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SCRIPT_FILE="$ROOT/scripts/google-sheets-intake.gs"

echo ""
echo "Hotel Subsidy Solutions — Google Sheet setup"
echo "============================================"
echo ""
echo "I cannot create the sheet inside your Google account from here."
echo "This opens Google Apps Script and copies the setup code for you."
echo ""
echo "Then:"
echo "  1. Paste into the new project (Cmd+V)"
echo "  2. Save"
echo "  3. Run: setupHotelSubsidyIntake"
echo "  4. Authorize when Google asks"
echo "  5. Deploy → Web app → Anyone → copy URL"
echo "  6. Add to .env: VITE_GOOGLE_SHEETS_URL=<url>"
echo ""

if command -v pbcopy >/dev/null 2>&1; then
  pbcopy < "$SCRIPT_FILE"
  echo "✓ Setup script copied to clipboard"
elif command -v xclip >/dev/null 2>&1; then
  xclip -selection clipboard < "$SCRIPT_FILE"
  echo "✓ Setup script copied to clipboard"
else
  echo "Copy the contents of: $SCRIPT_FILE"
fi

if command -v open >/dev/null 2>&1; then
  open "https://script.google.com/home/projects/create"
  echo "✓ Opened Google Apps Script in your browser"
else
  echo "Open: https://script.google.com/home/projects/create"
fi

echo ""
