# Wiring the Contact and Early Access forms to Google Sheets

The site is a static export with no backend, so both lead-capture forms
(`components/sections/contact/ContactForm.tsx` and
`components/sections/early-access/EarlyAccessForm.tsx`) post straight to a
single Google Apps Script "Web App" that writes each submission into a
Google Sheet. No server of ours is involved. Both forms share one endpoint,
defined once in `lib/leadFormEndpoint.ts`, and each sends a `form` field
("contact" or "early_access") so the script can route each submission to
its own tab.

## 1. Create the sheet

1. Create a new Google Sheet (or use an existing one) with two tabs:
   - `Leads` — headers in row 1: `Timestamp`, `Name`, `Email`, `Company`,
     `Message`.
   - `Early Access` — headers in row 1: `Timestamp`, `Name`, `Company`,
     `Email`, `Role`.

## 2. Add the script

1. In the sheet, go to **Extensions → Apps Script**.
2. Delete whatever is in `Code.gs` and paste this:

   ```javascript
   function doPost(e) {
     var data = e.parameter;
     var ss = SpreadsheetApp.getActiveSpreadsheet();

     if (data.form === 'early_access') {
       var eaSheet = ss.getSheetByName('Early Access');
       eaSheet.appendRow([
         new Date(),
         data.name || '',
         data.company || '',
         data.email || '',
         data.role || ''
       ]);
     } else {
       var leadsSheet = ss.getSheetByName('Leads');
       leadsSheet.appendRow([
         new Date(),
         data.name || '',
         data.email || '',
         data.company || '',
         data.message || ''
       ]);
     }

     return ContentService
       .createTextOutput(JSON.stringify({ result: 'success' }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```

3. Save the project (any name is fine).

## 3. Deploy it as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**. Google will ask you to authorize the script the first
   time, since it's writing to your own sheet, that's expected.
5. Copy the **Web app URL** it gives you. It looks like
   `https://script.google.com/macros/s/XXXXXXXX/exec`.

## 4. Point both forms at it

Open `lib/leadFormEndpoint.ts` and set:

```ts
export const GOOGLE_SHEETS_ENDPOINT = "https://script.google.com/macros/s/XXXXXXXX/exec";
```

Rebuild and deploy the site. Contact submissions land as new rows in the
`Leads` tab; early-access requests land in the `Early Access` tab.

## Notes

- If `GOOGLE_SHEETS_ENDPOINT` is left blank, both forms fall back to
  opening the visitor's email client with a prefilled message to
  `hello@fisga.co`, so neither is ever a dead end even before this is set
  up.
- Apps Script Web Apps don't send back CORS headers, so the forms can't
  read whether the request actually succeeded, they just report success
  once the request is sent. If rows aren't showing up, check
  **Executions** in the Apps Script editor for errors.
- If you ever want a redeploy with a new URL (e.g. after editing the
  script), use **Deploy → Manage deployments → Edit → New version**, the
  URL stays the same across versions, only a brand-new deployment changes
  it.
- Re-using the same sheet for the "Book a demo" / Koalendar booking page
  on `/contact` isn't needed. Koalendar sends its own notifications for
  booked meetings separately.
