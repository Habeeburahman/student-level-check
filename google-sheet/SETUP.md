# Collect every result in one Google Sheet

Do this once. It takes about ten minutes and is free.

1. Sign in with the agency's Google account and make a new sheet. Name it, for example, "Student levels".
2. In the sheet, open **Extensions > Apps Script**. Delete what is there and paste everything from `Code.gs`. Save.
3. Open **Project settings** (the gear), scroll to **Script properties**, and add one:
   Property `STAFF_KEY`, value: a long password that only staff will know (at least 8 characters).
4. Choose **Deploy > New deployment**, type **Web app**.
   Execute as: **Me**. Who has access: **Anyone**. Press **Deploy** and allow the permissions.
5. Copy the web address that ends in `/exec`.
6. Open `js/config.js`, paste the address between the quotes after `sheetUrl:`, and save.
7. Run `node tools/build-sw.js`, then upload the site again.

Now every finished check is saved on the phone first, then sent to the sheet. If there is no internet, it waits and is sent later.
The Staff page asks for the `STAFF_KEY` and shows the results from every device.

Good to know
- "Anyone" lets students send a result without a Google account. Reading results always needs the staff key.
- The sheet holds children's names and results. Share it only with staff who need it.
- To remove a student, delete the row in the sheet.
