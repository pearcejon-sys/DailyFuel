DAILYFUEL v1.3
Unzip the archive. Upload the CONTENTS of DailyFuel to a static HTTPS host.
GitHub Pages: create a repository, upload all files including icons, then Settings > Pages > Deploy from a branch > main / root. Open the published URL in Safari on iPhone. Share > Add to Home Screen. Open the installed app online once before using offline.
Alternative: use a static hosting provider with a folder upload feature.
No server, account, API key or Raspberry Pi required for the app itself. Hosting may require an account. A public repository exposes the application code, not the locally stored diary.
The starter food values are illustrative generic estimates, not a verified CoFID extract. Check packaging for branded products. The default target of 2000 kcal is a placeholder; exercise credit defaults to 50%. Exercise estimates use approximate MET values minus resting expenditure. Set a suitable personal target.
Diary is stored locally in the browser; Safari and installed app storage may differ. Export JSON backups regularly. Restore replaces the existing diary. No automatic cross-device sync. Photos are not included.
For offline updates, change the cache version in service-worker.js when publishing changes. HTTPS is required for service workers except localhost. Opening index.html directly is not a supported installation method.

Version 1.1: progressive calorie dial colour; existing diary storage key unchanged. Close all app windows and reopen online to activate the updated offline cache.

Version 1.2: visible version label, versioned assets and immediate service worker activation with network-first updates. Back up diary before updating.

Version 1.3: 55 personalised favourites are added once to existing or new diaries. Matching name/unit favourites retain their existing values. Favourites are searchable, grouped, editable, and deletable. Older backups receive the one-time starter import on restore. The original diary storage key is retained. The supplied favourites are included in the static app source and visible to anyone who can access the hosted source; diary records remain local.
