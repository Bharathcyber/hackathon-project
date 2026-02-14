const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import Google Sheets and Email modules
const { initializeGoogleSheets, addRegistrationToSheet, createSheetHeaders } = require('./googleSheets');
const { initializeEmailService, sendRegistrationConfirmationEmail } = require('./mailer');

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory database (for demo - replace with real DB later)
const registrations = [];
const hackathonData = {
    name: 'TechHub Hackathon 2026',
    date: 'April 20-21, 2026',
    description: 'Build Tomorrow\'s Solutions Today',
    location: 'Bangalore & Online'
};

const problems = [
    {
        id: 1,
        track: 'Track 1: Sustainability',
        title: 'Smart Water Management System',
        description: 'Build an IoT-based solution to monitor and optimize water usage in urban areas.',
        difficulty: 'Medium'
    },
    {
        id: 2,
        track: 'Track 2: HealthTech',
        title: 'Telemedicine Platform',
        description: 'Develop a web platform connecting patients with healthcare providers.',
        difficulty: 'Medium'
    },
    {
        id: 3,
        track: 'Track 3: EdTech',
        title: 'Personalized Learning Assistant',
        description: 'Create an AI-powered platform that adapts learning content based on student performance.',
        difficulty: 'Hard'
    },
    {
        id: 4,
        track: 'Track 4: AI/ML',
        title: 'Sentiment Analysis for Social Good',
        description: 'Build a machine learning model to analyze public sentiment on social issues.',
        difficulty: 'Hard'
    },
    {
        id: 5,
        track: 'Track 5: Cybersecurity',
        title: 'Fraud Detection System',
        description: 'Develop a real-time fraud detection system for e-commerce transactions.',
        difficulty: 'Hard'
    },
    {
        id: 6,
        track: 'Track 6: Open Innovation',
        title: 'Your Own Idea!',
        description: 'Propose and build your own solution to any real-world problem.',
        difficulty: 'Varies'
    }
];

const events = [
    { date: 'March 15, 2026', title: 'Registration Opens', description: 'Register your team or join individually' },
    { date: 'April 1, 2026', title: 'Problem Statements Released', description: 'All challenges are revealed' },
    { date: 'April 15, 2026', title: 'Pre-Hackathon Workshop', description: 'Technical workshops and Q&A' },
    { date: 'April 20, 2026', title: 'Hackathon Kickoff', description: 'Opening ceremony and team introductions' },
    { date: 'April 20-21, 2026', title: '24-Hour Coding Marathon', description: 'Build your solution' },
    { date: 'April 21, 2026', title: 'Project Submission Deadline', description: 'Final submission time' },
    { date: 'April 21, 2026', title: 'Project Presentations & Judging', description: 'Present to judges' },
    { date: 'April 21, 2026', title: 'Awards & Closing Ceremony', description: 'Results and celebration' }
];

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
    res.json({ 
        message: 'Server is running', 
        timestamp: new Date(),
        status: 'OK'
    });
});

// ===== HACKATHON DATA =====
app.get('/api/hackathon', (req, res) => {
    res.json({
        success: true,
        data: hackathonData,
        totalParticipants: registrations.length
    });
});

// ===== PROBLEMS/CHALLENGES =====
app.get('/api/problems', (req, res) => {
    res.json({
        success: true,
        data: problems
    });
});

app.get('/api/problems/:id', (req, res) => {
    const problem = problems.find(p => p.id === parseInt(req.params.id));
    
    if (!problem) {
        return res.status(404).json({
            success: false,
            message: 'Problem not found'
        });
    }
    
    res.json({
        success: true,
        data: problem
    });
});

// ===== EVENTS/SCHEDULE =====
app.get('/api/events', (req, res) => {
    res.json({
        success: true,
        data: events
    });
});

// ===== REGISTRATION =====
app.post('/api/register', async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            college,
            participationType,
            teamName,
            teamSize,
            skills,
            preferredTrack,
            experience,
            motivation,
            agreement,
            newsletter
        } = req.body;

        // Validation
        if (!fullName || !email || !phone || !college || !skills || !preferredTrack || !experience) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Check for duplicate registration
        const existingUser = registrations.find(r => r.email === email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'This email is already registered'
            });
        }

        // Team validation
        if (participationType === 'team' && (!teamName || !teamSize || teamSize < 2 || teamSize > 5)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid team information'
            });
        }

        // Create registration object
        const registration = {
            id: registrations.length + 1,
            fullName,
            email,
            phone,
            college,
            participationType,
            teamName: participationType === 'team' ? teamName : null,
            teamSize: participationType === 'team' ? teamSize : null,
            skills,
            preferredTrack,
            experience,
            motivation: motivation || '',
            agreement,
            newsletter: newsletter || false,
            registeredAt: new Date(),
            status: 'confirmed'
        };

        // Save registration
        registrations.push(registration);

        // Log for demonstration
        console.log(`\n✅ New Registration: ${fullName}`);
        console.log(`   Type: ${participationType.toUpperCase()}`);
        console.log(`   Email: ${email}`);
        console.log(`   Track: ${preferredTrack}`);
        console.log(`   Total Registrations: ${registrations.length}\n`);

        // Save to Google Sheets
        try {
            await addRegistrationToSheet(registration);
        } catch (sheetError) {
            console.error('⚠️  Google Sheets save failed (continuing with in-memory storage):', sheetError.message);
        }

        // Send confirmation email
        try {
            await sendRegistrationConfirmationEmail(registration);
        } catch (emailError) {
            console.error('⚠️  Email sending failed:', emailError.message);
        }

        // Return success response
        res.status(201).json({
            success: true,
            message: 'Registration successful!',
            registrationId: registration.id,
            data: {
                name: fullName,
                email: email,
                type: participationType,
                track: preferredTrack
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
});

// ===== GET ALL REGISTRATIONS (Admin) =====
app.get('/api/registrations', (req, res) => {
    res.json({
        success: true,
        totalRegistrations: registrations.length,
        data: registrations
    });
});

// ===== GET REGISTRATION STATS =====
app.get('/api/stats', (req, res) => {
    const individuals = registrations.filter(r => r.participationType === 'individual').length;
    const teams = registrations.filter(r => r.participationType === 'team').length;
    const trackCounts = {};

    registrations.forEach(r => {
        trackCounts[r.preferredTrack] = (trackCounts[r.preferredTrack] || 0) + 1;
    });

    res.json({
        success: true,
        data: {
            totalRegistrations: registrations.length,
            individuals,
            teams,
            trackCounts
        }
    });
});

// ===== 404 NOT FOUND =====
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        path: req.path
    });
});

// ===== ERROR HANDLING MIDDLEWARE =====
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: err.message
    });
});

// ===== START SERVER =====
app.listen(PORT, async () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 TechHub Hackathon Server Started');
    console.log('='.repeat(50));
    console.log(`📍 Server running on: http://localhost:${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📍 API Docs:\n`);
    console.log('   GET  /api/health             - Health check');
    console.log('   GET  /api/hackathon          - Hackathon info');
    console.log('   GET  /api/problems           - All problems');
    console.log('   GET  /api/problems/:id       - Specific problem');
    console.log('   GET  /api/events             - Event timeline');
    console.log('   POST /api/register           - Register for hackathon');
    console.log('   GET  /api/registrations      - Get all registrations');
    console.log('   GET  /api/stats              - Get registration stats');
    console.log('='.repeat(50));
    
    // Initialize Google Sheets
    console.log('\n📊 Initializing Google Sheets...');
    const sheetsInitialized = await initializeGoogleSheets();
    if (sheetsInitialized) {
        await createSheetHeaders();
    }
    
    // Initialize Email Service
    console.log('\n📧 Initializing Email Service...');
    const emailInitialized = initializeEmailService();
    
    console.log('\n' + '='.repeat(50));
    console.log('✅ All services initialized');
    console.log('='.repeat(50) + '\n');
});
