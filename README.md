# 🎮 TechHub Hackathon 2026 - Gaming Edition

> **TACTICAL WARFARE IN CODE** | Call of Duty Inspired Gaming Theme

## 📋 Quick Start

### Start Backend Server (Terminal 1)
```bash
cd server
npm install    # First time only
npm start      # Runs on http://localhost:5000
```

### Start Frontend Server (Terminal 2)
```bash
cd client
npx http-server -p 8000   # Runs on http://localhost:8000
```

### Open Website
Visit: **http://localhost:8000**

---

## ✨ What's Included

### 🎨 **Gaming Frontend**
- Dark futuristic UI with neon green accents
- 3D animations and particle effects
- Flip-card problem statements
- Matrix-style scanlines
- Glowing tactical branding
- Gaming fonts (Audiowide, Orbitron)
- Fully responsive mobile design

### 📤 **Email Integration**
- Auto-confirmation emails via Gmail
- HTML-formatted email templates
- Bulk notification capability
- Event announcements

### 📊 **Google Sheets Integration**
- Auto-save registrations to Google Sheets
- Real-time data sync
- Service account authentication

### 🔌 **REST API**
```
GET  /api/health              # Server status
GET  /api/hackathon           # Event info
GET  /api/problems            # Challenges
GET  /api/events              # Timeline
POST /api/register            # Submit registration
GET  /api/stats               # Registration stats
```

---

## 🛠️ Setup Instructions

### 1. Google Sheets Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a service account → Download JSON key
3. Save to `server/credentials.json`
4. Create Google Sheet named "Registrations"
5. Share sheet with service account email
6. Add Spreadsheet ID to `.env`

### 2. Email Setup
1. Enable 2FA on Gmail account
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Update `.env`:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ```

### 3. Environment Variables
Create `server/.env`:
```
PORT=5000
GOOGLE_SHEETS_ID=your-spreadsheet-id
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

---

## 📁 Project Structure

```
hackathon-project/
├── client/                    # Frontend (Gaming UI)
│   ├── index.html            # Tactical HTML structure
│   ├── style.css             # Gaming theme CSS (1150+ lines)
│   └── script.js             # Interactive features
│
├── server/                    # Backend (Node.js)
│   ├── server.js             # Express server
│   ├── googleSheets.js        # Google Sheets API
│   ├── mailer.js             # Email service
│   ├── credentials.json      # [Add your GCP credentials]
│   ├── package.json
│   └── .env                  # [Add your config]
│
└── DEPLOYMENT_GUIDE.md       # Complete setup guide
```

---

## 🎯 Features

### ⚔️ Tactical Design Elements
- **Hero Section** with 3D shapes
- **Combat Zones** (6 problem tracks)
- **Final Objectives** with flip-card animation
- **Operation Timeline** with markers
- **Squad Formation** (solo/team registration)
- **Rank System** (Recruit to Elite experience levels)
- **Battle Motivation** text input

### 🎮 Interactive Elements
- Expandable FAQ with toggle buttons
- Smooth scroll navigation
- Form validation with gaming messages
- Particle effects on background
- Glitch text animations
- 3D card hover effects

### 📧 Automated Features
- Email confirmations on registration
- HTML-formatted email templates
- Automatic Google Sheets data sync
- Real-time registration statistics

---

## 🧪 Testing

### Test Registration via curl
```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName":"Test User",
    "email":"test@example.com",
    "phone":"9999999999",
    "college":"Test College",
    "participationType":"individual",
    "skills":"Python",
    "preferredTrack":"AI/ML",
    "experience":"Intermediate",
    "agreement":true
  }'
```

### Check API Health
```bash
curl http://localhost:5000/api/health
```

---

## 🎨 Customization

### Change Colors
Edit `client/style.css` CSS variables:
```css
:root {
    --accent: #00ff00;           /* Primary neon color */
    --accent-blue: #00bfff;      /* Blue accent */
    --accent-red: #ff0000;       /* Red accent */
    --accent-purple: #bb86fc;    /* Purple accent */
}
```

### Modify Problem Tracks
Edit HTML in `client/index.html`:
- Hero stats
- Combat zones
- Final objectives
- Problem descriptions

### Update Email Template
Edit `server/mailer.js`:
- Change email HTML formatting
- Customize subject lines
- Add branding/images

---

## 🚀 Deployment

### Frontend (To Netlify/Vercel)
```bash
cd client
# Deploy the entire client folder
```

### Backend (To Heroku/AWS)
```bash
cd server
# Configure environment variables
# Deploy the server folder
```

### Google Sheets
- Spreadsheet must exist before deployment
- Service account must have editor access
- Share link: Will auto-populate registrations

---

## 📊 What Gets Saved

### Google Sheets Columns
- Registration ID
- Full Name
- Email
- Phone
- College/Organization
- Participation Type
- Team Name (if team)
- Team Size (if team)
- Skills
- Preferred Track
- Experience Level
- Motivation
- Registration Time
- Status

### Email Sent To Registrant
- Confirmation message
- Registration ID
- Event timeline
- Important dates
- Next steps

---

## ⚙️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Frontend not loading | Ensure `npx http-server` is running on port 8000 |
| Email not sending | Check `.env` has correct Gmail app password |
| Sheets not syncing | Verify `credentials.json` exists and sheet is shared |
| Form submission fails | Open DevTools (F12) to check console errors |
| Port 5000 in use | Kill process: `npx fkill 5000` |

---

## 📞 Support Files

- `DEPLOYMENT_GUIDE.md` - Complete deployment instructions
- `server/SETUP_GUIDE.md` - Google Sheets & Email setup
- Browser DevTools - Check for JavaScript errors
- `index.html` - View source for tactical structure

---

## 🎖️ Status

✅ **Development Complete**  
✅ **Google Sheets Integration Ready**  
✅ **Email Notifications Active**  
✅ **Gaming Frontend Deployed**  
✅ **API Endpoints Tested**  

**🚀 Ready for Production!**

---

**Version**: 1.0 Gaming Edition  
**Last Updated**: February 14, 2026  
**Theme**: Call of Duty Inspired Tactical Gaming  
**Status**: Production Ready ✅
