# DnC Ventures website

The site at **dncventures.in**. Plain HTML, CSS and JavaScript, so there is no build step.

## Files
- `index.html`: the page, its styles and the Side Kick view (`#other-work`)
- `app.js`: the 3D crowd, scroll scenes and the brief form
- `lib/`: three.js r147 and the Archivo font, with their licences
- `img/`: photos
- `scripts/briefs-sheet-script.gs`: the Google Apps Script that writes form briefs to the "DnC Ventures website briefs" sheet

## Deploying on Vercel
1. On vercel.com, choose **Add New › Project** and import this repo.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Under **Settings › Domains**, add `dncventures.in` and `www.dncventures.in`, then add the DNS records Vercel shows at Hostinger.

Every push to `main` goes live. Pushes to other branches get preview links.

## Brief form
The `SHEET` constant at the top of `app.js` holds the Apps Script Web app URL. If you redeploy the script as a **new deployment**, its URL changes, so update `SHEET`. Choosing **Manage deployments › Edit › New version** keeps the same URL.
