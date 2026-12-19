# PAM Airport · Vacation Planner 2027

**Live site:** https://hunnihhh.github.io/vacation-planner-2027/

A shared calendar for the team's 2027 vacations. Everyone can view it. Only **Areef** and **Alim** can make changes, after signing in with their own passwords.

**Features:** a year calendar for each person and for the whole team, remaining leave days, an easy date box ("1st January to 15th"), Fridays set as days off automatically, blackout dates with warnings, Maldives public holidays, a separate international holiday list, a full edit history, and an Excel download in the 2026 layout.

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `firebase-config.js` | Your Firebase settings and the two managers' emails |
| `seed.js` | Starter data: team, leave types and 2027 holidays |
| `firestore.rules` | Database security rules: everyone can read, only managers can write, and history can't be edited |

## One-time setup (about 10 minutes)

1. **Create the Firebase project.** Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project** (free Spark plan).
2. **Create the database.** Go to **Build → Firestore Database → Create database** → choose production mode → pick a location close to you (e.g. `asia-south1`).
3. **Add the security rules.** Open **Firestore → Rules**, paste the contents of `firestore.rules`, and put in the two managers' real emails. Then click **Publish**.
4. **Turn on password sign-in.** Go to **Build → Authentication → Get started → Email/Password → Enable**.
5. **Create the two manager logins.** Go to **Authentication → Users → Add user**, once for Areef and once for Alim, each with their email and a starting password.
6. **Register the website.** Go to **Project settings → Your apps → Web (</>)**, register the app, and copy the `firebaseConfig` values into `firebase-config.js`. Put the same two emails in `MANAGER_EMAILS`.
7. **Allow the website address.** Go to **Authentication → Settings → Authorized domains** and add `<your-github-username>.github.io`.
8. **Publish on GitHub Pages.** In the repo, open **Settings → Pages → Deploy from a branch → `main` / root → Save**.
9. **Load the starter data.** Open the site, sign in as Areef or Alim, and tap **"Load team, leave types & holidays"**.

## Notes

- Anyone with the link can **view** the planner. Only the two manager accounts can **change** it. Firebase enforces this, not the page.
- Managers can change their password in the app (tap their name → Change password). They can also use "Forgot password?" on the sign-in screen.
- The Islamic holiday dates are expected dates. Tick "confirmed" in **Settings → Public holidays** once they are announced.

## Google Sheet sync

Sheet: **Vacation Calendar 2027** (CALENDAR tab + Q1–Q4 tabs).

Areef or Alim can keep the planner in step with the team's Google Sheet ("AIRPORT TEAM ANNUAL CALENDAR").

1. In Google Sheets: **Share → General access → Anyone with the link → Viewer**.
2. On the planner's **Year plan** page, tap **Sync from Google Sheet** (or **↻ Sync** later) and paste the sheet link.
3. Check the list of changes, then tap **Apply changes**.

The planner reads the **Remarks** column, written like this:
- Vacations: `Naaim AL (13th February - 06th March)`, `Naaim AL 01st - 12th` (the month comes from the row)
- Birthdays: `Afrah Birthday 25th`
- Public holidays: `08th - First day of Ramadan`, `Eid Al Adha - 17th`
- Anything else without a date (e.g. `Q1 Outing last week`) becomes that month's note.

**The sheet is the master copy.** After a sync the planner matches the sheet exactly for that year: vacations, birthdays, Maldives public holidays and month notes that aren't in the sheet are replaced or removed, including ones added by hand on the website. Blackout dates, international holidays and other years are kept. Syncing again never duplicates anything.

Write every public holiday as text in the Remarks (e.g. `03rd - Victory Day`). The planner reads text, not cell colours.

### Leave balance
- Like the sheet: everyone starts with the entitlement in the Q tabs (30). In a leave, **Fridays are days off (DO, not deducted)** and **public holidays count as AL**.
- **Balance today** goes down as each leave day is taken; **after planned leave** shows what is left once every booked vacation is taken (the sheet's year-end BLNC).
- **Team by month** shows DO / AL / BLNC per person for the month, like the Q tabs.
- **Advance leave** (days taken early, e.g. Hamdhoon 10 days from April) is deducted from that month on. The sync detects it from the Q tabs: a constant drop in BLNC that the dates do not explain. Managers can also set it in Settings → Team & balances.
- On sync, the planner checks the Q tabs' BLNC against the dates and lists any month that still does not add up.

