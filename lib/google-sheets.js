import { google } from 'googleapis';
import { INTAKE_HEADERS, payloadToRow } from './intake-columns.js';

const SHEET_NAME = 'Inquiries';
const SPREADSHEET_TITLE = 'Hotel Subsidy Inquiries';

function parseServiceAccount() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  }

  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!email || !privateKey) {
    throw new Error(
      'Google Sheets credentials missing. Set GOOGLE_SERVICE_ACCOUNT_JSON or GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY.',
    );
  }

  return {
    client_email: email,
    private_key: privateKey,
  };
}

export function getGoogleAuth() {
  const credentials = parseServiceAccount();
  return new google.auth.GoogleAuth({
    credentials,
    scopes: [
      'https://www.googleapis.com/auth/spreadsheets',
      'https://www.googleapis.com/auth/drive',
    ],
  });
}

export function getSheetsClient() {
  return google.sheets({ version: 'v4', auth: getGoogleAuth() });
}

export function getDriveClient() {
  return google.drive({ version: 'v3', auth: getGoogleAuth() });
}

export async function createIntakeSpreadsheet() {
  const auth = getGoogleAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const drive = google.drive({ version: 'v3', auth });

  let spreadsheetId;
  let spreadsheetUrl;

  let headerSheetId = 0;

  try {
    const { data } = await sheets.spreadsheets.create({
      requestBody: {
        properties: { title: SPREADSHEET_TITLE },
        sheets: [{ properties: { title: SHEET_NAME } }],
      },
    });
    spreadsheetId = data.spreadsheetId;
    spreadsheetUrl = data.spreadsheetUrl;
    headerSheetId = data.sheets[0].properties.sheetId;
  } catch (err) {
    const { data } = await drive.files.create({
      requestBody: {
        name: SPREADSHEET_TITLE,
        mimeType: 'application/vnd.google-apps.spreadsheet',
      },
      fields: 'id, webViewLink',
    });
    spreadsheetId = data.id;
    spreadsheetUrl = data.webViewLink;

    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const sheet = meta.data.sheets?.find((s) => s.properties?.title === SHEET_NAME)
      || meta.data.sheets?.[0];
    headerSheetId = sheet?.properties?.sheetId ?? 0;

    if (sheet?.properties?.title !== SHEET_NAME) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              updateSheetProperties: {
                properties: { sheetId: headerSheetId, title: SHEET_NAME },
                fields: 'title',
              },
            },
          ],
        },
      });
    }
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
            properties: { sheetId: headerSheetId, gridProperties: { frozenRowCount: 1 } },
            fields: 'gridProperties.frozenRowCount',
          },
        },
        {
          repeatCell: {
            range: {
              sheetId: headerSheetId,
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

  return { spreadsheetId, spreadsheetUrl, serviceAccountEmail: parseServiceAccount().client_email };
}

export async function appendIntakeRow(payload) {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  if (!spreadsheetId) {
    throw new Error('GOOGLE_SHEET_ID is not configured.');
  }

  const sheets = getSheetsClient();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${SHEET_NAME}!A:W`,
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values: [payloadToRow(payload)] },
  });
}
