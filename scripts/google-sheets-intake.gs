/**
 * Hotel Subsidy Solutions — intake Google Sheet setup
 *
 * ONE-TIME SETUP (about 3 minutes):
 * 1. Open https://script.google.com → New project
 * 2. Paste this entire file → Save (Ctrl/Cmd+S)
 * 3. Run setupHotelSubsidyIntake → Authorize when prompted
 * 4. Deploy → New deployment → Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 5. Copy the Web app URL into .env:
 *      VITE_GOOGLE_SHEETS_URL=<paste URL here>
 * 6. Add the same variable in Vercel → redeploy the site
 */

const SHEET_NAME = 'Inquiries';
const SPREADSHEET_TITLE = 'Hotel Subsidy Inquiries';

const HEADERS = [
  'Submitted At',
  'Name',
  'Phone',
  'Email',
  'Company',
  'State',
  'City',
  'Location',
  'District',
  'Zone',
  'Land Size',
  'Land Unit',
  'Road Width (m)',
  'Estimated Land Cost (Cr)',
  'Project Type',
  'Total Rooms',
  'Restaurants',
  'Banquets',
  'Bars',
  'Meeting Rooms',
  'Estimated Project Cost (Cr)',
  'Estimated FCI (Cr)',
  'Notes',
];

/**
 * Run this once. Creates the spreadsheet in your Google Drive and saves its ID.
 */
function setupHotelSubsidyIntake() {
  const existingId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');

  if (existingId) {
    const existing = SpreadsheetApp.openById(existingId);
    uiAlert_(
      'Sheet already set up',
      'Spreadsheet: ' + existing.getUrl() + '\n\nNext: Deploy → Web app → copy URL to VITE_GOOGLE_SHEETS_URL',
    );
    return;
  }

  const spreadsheet = SpreadsheetApp.create(SPREADSHEET_TITLE);
  const sheet = spreadsheet.getSheets()[0];
  sheet.setName(SHEET_NAME);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.autoResizeColumns(1, HEADERS.length);

  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());

  uiAlert_(
    'Google Sheet created',
    'Spreadsheet: ' + spreadsheet.getUrl()
      + '\n\nNext steps:'
      + '\n1. Deploy → New deployment → Web app'
      + '\n2. Execute as: Me'
      + '\n3. Who has access: Anyone'
      + '\n4. Copy deployment URL → VITE_GOOGLE_SHEETS_URL in .env and Vercel',
  );
}

function doGet() {
  return ContentService.createTextOutput('Hotel Subsidy Solutions intake endpoint is active.');
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
    if (!spreadsheetId) {
      throw new Error('Run setupHotelSubsidyIntake() first.');
    }

    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error('Inquiries sheet not found. Re-run setupHotelSubsidyIntake().');
    }

    const data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || '',
      data.phone || '',
      data.email || '',
      data.company || '',
      data.state || '',
      data.city || '',
      data.location || '',
      data.district || '',
      data.zone || '',
      data.landSize || '',
      data.landUnit || '',
      data.roadWidth || '',
      data.estimatedLandCost || '',
      data.projectType || '',
      data.totalRooms || '',
      data.restaurants || '',
      data.banquets || '',
      data.bars || '',
      data.meetingRooms || '',
      data.estimatedProjectCost || '',
      data.estimatedFci || '',
      data.notes || '',
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function uiAlert_(title, message) {
  try {
    SpreadsheetApp.getUi().alert(title, message, SpreadsheetApp.getUi().ButtonSet.OK);
  } catch (err) {
    Logger.log(title + ': ' + message);
  }
}
