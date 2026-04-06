const SPREADSHEET_ID = "1b3X-GaozlP1hE5UO9a3JH-6QtpfC6TcmVEh-_w_JFdo";
const SHEET_NAME = "";

const HEADERS = [
  "submittedAt",
  "name",
  "phone",
  "email",
  "problemType",
  "preferredContact",
  "message",
  "source",
  "pagePath",
  "referrer"
];

function getTargetSheet(spreadsheet) {
  if (SHEET_NAME) {
    return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  }

  const sheets = spreadsheet.getSheets();
  return sheets.length > 0 ? sheets[0] : spreadsheet.insertSheet("Sheet1");
}

function ensureHeaders(sheet) {
  const lastRow = sheet.getLastRow();
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  const currentHeaders =
    lastRow > 0 ? headerRange.getValues()[0].map((value) => String(value || "").trim()) : [];
  const hasHeaderValues = currentHeaders.some(Boolean);

  if (lastRow === 0) {
    headerRange.setValues([HEADERS]);
    return;
  }

  if (!hasHeaderValues) {
    sheet.insertRows(1, 1);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    return;
  }

  HEADERS.forEach((header, index) => {
    if (!currentHeaders[index]) {
      sheet.getRange(1, index + 1).setValue(header);
    }
  });
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = getTargetSheet(spreadsheet);

  return jsonResponse({
    ok: true,
    spreadsheetId: SPREADSHEET_ID,
    sheetName: sheet.getName()
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getTargetSheet(spreadsheet);

    ensureHeaders(sheet);

    const row = HEADERS.map((header) => payload[header] || "");
    sheet.appendRow(row);

    return jsonResponse({
      ok: true,
      sheetName: sheet.getName()
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      error: error && error.message ? error.message : "Unknown error"
    });
  } finally {
    lock.releaseLock();
  }
}
