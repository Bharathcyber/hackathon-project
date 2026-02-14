# Deploy Online (Netlify + Render)

## 1) Deploy Backend (Render)
1. Push this project to GitHub.
2. In Render, create a new Blueprint and select this repo.
3. Render will detect `render.yaml` and create `hackathon-server`.
4. Set these environment variables in Render service settings:
   - `GOOGLE_SHEET_ID`
   - `GOOGLE_SERVICE_ACCOUNT_JSON` (paste full service-account JSON as one-line JSON)
   - `EMAIL_SERVICE=gmail`
   - `EMAIL_USER`
   - `EMAIL_PASSWORD`
5. Deploy and copy your backend URL, for example:
   - `https://hackathon-server.onrender.com`

## 2) Deploy Frontend (Netlify)
1. In Netlify, import the same GitHub repo.
2. Base directory: leave empty (repo root).
3. Build command: leave empty.
4. Publish directory: `client`.
5. After first deploy, open `netlify.toml` and replace:
   - `https://REPLACE-WITH-YOUR-RENDER-URL.onrender.com`
   with your actual Render backend URL.
6. Re-deploy Netlify.

## 3) Verify
- Frontend opens on Netlify URL.
- `GET /api/health` works through Netlify domain.
- Form submission stores data in Google Sheet and sends email.

## Notes
- Frontend now uses:
  - `http://localhost:5000/api` on localhost
  - `/api` in production (proxied by Netlify redirects)
- Backend accepts either env key:
  - `GOOGLE_SHEET_ID` (preferred)
  - `GOOGLE_SHEETS_ID` (legacy)
