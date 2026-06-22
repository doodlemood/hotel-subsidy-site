#!/usr/bin/env node
/**
 * Create or initialize the intake Google Sheet.
 *
 * Auto-create (often fails — service accounts have no Drive quota):
 *   GOOGLE_SERVICE_ACCOUNT_JSON="$(cat key.json)" npm run sheets:create
 *
 * Use your own sheet (recommended):
 *   1. Create a sheet at https://sheets.google.com → name it "Hotel Subsidy Inquiries"
 *   2. Rename tab to "Inquiries"
 *   3. Share with service account email as Editor
 *   4. GOOGLE_SHEET_ID="id-from-url" GOOGLE_SERVICE_ACCOUNT_JSON="$(cat key.json)" npm run sheets:create
 */

import { readFileSync, existsSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createIntakeSpreadsheet, getSheetsClient } from '../lib/google-sheets.js';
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

async function initExistingSheet(spreadsheetId) {
  const sheets = getSheetsClient();
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const firstSheet = meta.data.sheets?.[0];
  const sheetId = firstSheet?.properties?.sheetId ?? 0;
  const sheetTitle = firstSheet?.properties?.title ?? SHEET_NAME;

  if (sheetTitle !== SHEET_NAME) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            updateSheetProperties: {
              properties: { sheetId, title: SHEET_NAME },
              fields: 'title',
            },
          },
        ],
      },
    });
  }

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${SHEET_NAME}!A1`,
    valueInputOption: 'RAW',
    requestBody: { values: [INTAKE_HEADERS] },
  });

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          updateSheetProperties: {
            properties: { sheetId, gridProperties: { frozenRowCount: 1 } },
            fields: 'gridProperties.frozenRowCount',
          },
        },
        {
          repeatCell: {
            range: {
              sheetId,
              startRowIndex: 0,
              endRowIndex: 1,
              startColumnIndex: 0,
              endColumnIndex: INTAKE_HEADERS.length,
            },
            cell: {
              userEnteredFormat: { textFormat: { bold: true } },
            },
            fields: 'userEnteredFormat.textFormat.bold',
          },
        },
      ],
    },
  });

  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}`;
}

function writeEnvLocal(spreadsheetId) {
  const envPath = resolve(root, '.env.local');
  const lines = [
    `# Google Sheets intake — generated ${new Date().toISOString()}`,
    `GOOGLE_SHEET_ID=${spreadsheetId}`,
    'VITE_INTAKE_API_URL=/api/intake',
    '',
  ];
  writeFileSync(envPath, lines.join('\n'));
  console.log(`Wrote ${envPath}`);
}

try {
  let spreadsheetId = process.env.GOOGLE_SHEET_ID;
  let spreadsheetUrl;

  if (spreadsheetId) {
    spreadsheetUrl = await initExistingSheet(spreadsheetId);
    console.log('\n✓ Headers written to your sheet\n');
  } else {
    const result = await createIntakeSpreadsheet();
    spreadsheetId = result.spreadsheetId;
    spreadsheetUrl = result.spreadsheetUrl;
    console.log('\n✓ Google Sheet created\n');
    console.log('Service account:', result.serviceAccountEmail);
  }

  console.log('Spreadsheet URL:', spreadsheetUrl);
  console.log('Spreadsheet ID: ', spreadsheetId);
  console.log('\nNext: add GOOGLE_SHEET_ID + service account credentials to Vercel, then redeploy.\n');

  writeEnvLocal(spreadsheetId);
} catch (err) {
  console.error('\nFailed:', err.message);

  if (String(err.message).includes('quota')) {
    console.error('\nService accounts cannot create new sheets. Do this instead:');
    console.error('1. Open https://sheets.google.com → Blank spreadsheet');
    console.error('2. Name it "Hotel Subsidy Inquiries", rename tab to "Inquiries"');
    console.error('3. Share → Editor → intake-form-hotel-subsidy-solu@hotel-subsidy-site.iam.gserviceaccount.com');
    console.error('4. Copy the ID from the URL (between /d/ and /edit)');
    console.error('5. Run:');
    console.error('   GOOGLE_SHEET_ID="YOUR_ID" GOOGLE_SERVICE_ACCOUNT_JSON="$(cat ~/Downloads/hotel-subsidy-site-b97f66105586.json)" npm run sheets:create');
  } else if (String(err.message).includes('permission')) {
    console.error('\nEnable Google Sheets API + Google Drive API in Google Cloud.');
  }

  process.exit(1);
}
