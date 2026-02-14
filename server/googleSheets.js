const { google } = require('googleapis');
const path = require('path');

let sheets = null;
let spreadsheetId = process.env.GOOGLE_SHEET_ID || process.env.GOOGLE_SHEETS_ID;

function getGoogleAuthConfig() {
    const scopes = ['https://www.googleapis.com/auth/spreadsheets'];
    const jsonFromEnv = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

    if (jsonFromEnv) {
        try {
            const credentials = JSON.parse(jsonFromEnv);
            return { credentials, scopes };
        } catch (error) {
            console.error('Invalid GOOGLE_SERVICE_ACCOUNT_JSON:', error.message);
            return null;
        }
    }

    return {
        keyFile: path.join(__dirname, 'credentials.json'),
        scopes
    };
}

// ===== INITIALIZE GOOGLE SHEETS =====
async function initializeGoogleSheets() {
    try {
        // Check if Sheet ID exists
        if (!spreadsheetId) {
            console.log('Google Sheets not configured. Missing GOOGLE_SHEET_ID.');
            return false;
        }

        const authConfig = getGoogleAuthConfig();
        if (!authConfig) {
            return false;
        }

        // Load service account credentials from env JSON or credentials.json
        const auth = new google.auth.GoogleAuth(authConfig);
        const client = await auth.getClient();

        sheets = google.sheets({
            version: 'v4',
            auth: client
        });

        console.log('Google Sheets authenticated successfully');
        return true;
    } catch (error) {
        console.error('Google Sheets initialization failed:', error.message);
        return false;
    }
}

// ===== CREATE HEADERS =====
async function createSheetHeaders() {
    try {
        if (!sheets) return;

        const headers = [[
            'ID',
            'Full Name',
            'Email',
            'Phone',
            'College',
            'Participation Type',
            'Team Name',
            'Team Size',
            'Skills',
            'Preferred Track',
            'Experience',
            'Motivation',
            'Registered At'
        ]];

        await sheets.spreadsheets.values.update({
            spreadsheetId,
            range: 'Sheet1!A1:M1',
            valueInputOption: 'RAW',
            requestBody: { values: headers }
        });

        console.log('Sheet headers created successfully');
    } catch (error) {
        console.error('Error creating sheet headers:', error.message);
    }
}

// ===== ADD REGISTRATION =====
async function addRegistrationToSheet(registration) {
    try {
        if (!sheets) return;

        const row = [[
            registration.id,
            registration.fullName,
            registration.email,
            registration.phone,
            registration.college,
            registration.participationType,
            registration.teamName || '',
            registration.teamSize || '',
            registration.skills,
            registration.preferredTrack,
            registration.experience,
            registration.motivation || '',
            registration.registeredAt
        ]];

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: 'Sheet1!A:M',
            valueInputOption: 'USER_ENTERED',
            requestBody: { values: row }
        });

        console.log('Registration added to Google Sheets');
    } catch (error) {
        console.error('Error adding registration to sheet:', error.message);
    }
}

module.exports = {
    initializeGoogleSheets,
    createSheetHeaders,
    addRegistrationToSheet
};
