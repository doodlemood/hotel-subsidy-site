#!/usr/bin/env node
/**
 * Add headers to an existing Google Sheet (if you created it manually in Google Sheets).
 * Usage:
 *   GOOGLE_SERVICE_ACCOUNT_JSON="$(cat key.json)" GOOGLE_SHEET_ID="your-id" node scripts/init-intake-sheet.mjs
 */

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { getSheetsClient } from '../lib/google-sheets.js';
import { INTAKE_HEADERS } from '../lib/intake-columns.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const SHEET_NAME = 'Inquiries';

function loadEnvFile() {
  const envPath = resolve(root, '.env.local');
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq);
    const value = trimmed.slice(eq + 1);
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile();

const spreadsheetId = process.env.GOOGLE_SHEET_ID;
if (!spreadsheetId) {
  console.error('Set GOOGLE_SHEET_ID to your spreadsheet ID.');
  process.exit(1);
}

try {
  const sheets = getSheetsClient();
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${SHEET_NAME}!A1`,
    valueInputOption: 'RAW',
    requestBody: { values: [INTAKE_HEADERS] },
  });
  console.log('✓ Headers written to sheet:', spreadsheetId);
  console.log('URL: https://docs.google.com/spreadsheets/d/' + spreadsheetId);
} catch (err) {
  console.error('Failed:', err.message);
  process.exit(1);
}
