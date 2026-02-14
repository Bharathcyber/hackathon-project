# Google Sheets & Email Setup Guide

## 📊 Google Sheets Integration Setup

### Step 1: Create a Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Click on the project dropdown and select "NEW PROJECT"
3. Enter a project name (e.g., "Hackathon Registration")
4. Click "CREATE"

### Step 2: Enable Google Sheets API
1. Search for "Google Sheets API" in the search bar
2. Click on it and press "ENABLE"
3. Search for "Google Drive API" and enable it too

### Step 3: Create a Service Account
1. Go to "Credentials" in the left sidebar
2. Click "Create Credentials" → "Service Account"
3. Fill in the details and click "CREATE AND CONTINUE"
4. Skip the optional steps and click "DONE"

### Step 4: Generate JSON Key
1. In the Service Accounts list, click on the service account you created
2. Go to the "KEYS" tab
3. Click "Add Key" → "Create new key" → Select "JSON"
4. Click "CREATE" - a JSON file will download

### Step 5: Add Credentials to Project
1. Move the downloaded JSON file to the `server/` directory
2. Rename it to `credentials.json`
3. Update the `GOOGLE_SHEETS_ID` in `.env` file

### Step 6: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Rename the first sheet to "Registrations"
4. Copy the spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`
5. Add it to `.env`: `GOOGLE_SHEETS_ID=your_id_here`

### Step 7: Share the Sheet with Service Account
1. Open your Google Sheet
2. Click "Share"
3. Copy the service account email from your `credentials.json` file (the `client_email` field)
4. Paste it in the Share dialog and give it "Editor" access
5. Click "Share"

**After these steps, Google Sheets integration will be active!** ✅

---

## 📧 Email Configuration Setup

### Gmail Setup (Recommended)

#### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable "2-Step Verification"

#### Step 2: Generate App Password
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" and "Windows Computer"
3. Google will generate a 16-character password
4. Copy this password

#### Step 3: Update .env File
Open `server/.env` and update:
```
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
```

### Other Email Providers

#### Outlook/Microsoft
```
EMAIL_SERVICE=outlook
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

#### Custom SMTP Server
Edit `mailer.js` and configure the transporter directly:
```javascript
const transporter = nodemailer.createTransport({
    host: 'your-smtp-host.com',
    port: 587,
    secure: false,
    auth: {
        user: 'your-email',
        pass: 'your-password'
    }
});
```

**After configuration, registration emails will be sent automatically!** ✅

---

## 🧪 Testing the Integration

### Test Google Sheets
```bash
# Submit a registration through the form or API
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "college": "MIT",
    "participationType": "individual",
    "skills": "JavaScript, React",
    "preferredTrack": "AI/ML",
    "experience": "5 years",
    "agreement": true
  }'
```

### Check Email
- Registration should appear in Google Sheet within a few seconds
- Confirmation email should be sent to the provided email address

---

## ⚠️ Troubleshooting

### Google Sheets not working?
- ✅ Verify `credentials.json` exists in `/server` directory
- ✅ Check that `GOOGLE_SHEETS_ID` is correct in `.env`
- ✅ Ensure service account has Editor access to the sheet
- ✅ Check console logs for specific error messages

### Emails not being sent?
- ✅ Verify `EMAIL_USER` and `EMAIL_PASSWORD` in `.env`
- ✅ For Gmail: Make sure App Password is used (not your main password)
- ✅ Check SPAM/Promotions folder
- ✅ Verify sender email is correct
- ✅ Check console logs for error messages

### Server not starting?
```bash
# Make sure all dependencies are installed
npm install

# Check for syntax errors
node server.js

# View detailed logs
npm start
```

---

## 📝 Features Implemented

✅ **Google Sheets Integration**
- Auto-save registrations to Google Sheet
- Real-time data synchronization
- View all registrations in one place

✅ **Email Notifications**
- Automatic confirmation emails to registrants
- Beautiful HTML email templates
- Registration details in email
- Important event dates

✅ **Fallback System**
- In-memory database as backup if services fail
- Graceful error handling
- Server continues running even if Google Sheets/Email fails

✅ **Dashboard Ready**
- All registration data accessible via `/api/registrations`
- Stats available at `/api/stats`

---

## 🚀 Next Steps

1. Set up Google Sheets following the guide above
2. Configure email service in `.env`
3. Restart the server: `npm start`
4. Test with a sample registration
5. Monitor Google Sheet and email inbox for test data

**Your hackathon registration system is now fully functional!** 🎉
