# Google Sheet Lead Setup

This AstroVasudev project is ready to push consultation leads into your Google Sheet:

- Spreadsheet ID: `1b3X-GaozlP1hE5UO9a3JH-6QtpfC6TcmVEh-_w_JFdo`
- Default target tab: the first tab in this spreadsheet (`gid=0`)
- Optional: set `SHEET_NAME` in the Apps Script if you want a dedicated tab instead

## 1. Create the Apps Script webhook

1. Open the spreadsheet.
2. Go to `Extensions` -> `Apps Script`.
3. Replace the default code with the contents of [google-apps-script.js](/Users/prajwalshetty/Documents/astrovasudev-site/docs/google-apps-script.js).
4. Save the script.
5. Leave `SHEET_NAME` empty if you want leads to land in the first sheet tab from the link you shared.

## 2. Deploy it

1. Click `Deploy` -> `New deployment`.
2. Choose `Web app`.
3. Set execution to your Google account.
4. Set access to `Anyone`.
5. Deploy and copy the generated web app URL.

## 3. Add the webhook URL to the project

Create `/Users/prajwalshetty/Documents/astrovasudev-site/.env.local` with:

```bash
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/your-deployment-id/exec
```

Optional email notifications can be enabled with the SMTP variables in [.env.example](/Users/prajwalshetty/Documents/astrovasudev-site/.env.example).

## 4. Restart the app

Restart the Next.js dev server after adding the environment variable.

## 5. Test it

1. Open the website and submit the hero form or any service popup form.
2. Check the Google Sheet.
3. You should see columns like:
   `submittedAt`, `name`, `phone`, `email`, `problemType`, `preferredContact`, `message`, `source`, `pagePath`, `referrer`

Once that webhook URL is configured, every valid form submission from the AstroVasudev landing page and each service popup form will be posted to the Google Sheet and can also trigger email notifications.
