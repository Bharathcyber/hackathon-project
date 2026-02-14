// ===== Email Service =====
const nodemailer = require('nodemailer');

let transporter = null;

// ===== Initialize Email Service =====
function initializeEmailService() {
    try {
        const emailConfig = {
            service: process.env.EMAIL_SERVICE || 'gmail',
            auth: {
                user: process.env.EMAIL_USER || '',
                pass: process.env.EMAIL_PASSWORD || ''
            }
        };

        // Check if email credentials are provided
        if (!emailConfig.auth.user || !emailConfig.auth.pass) {
            console.warn('⚠️  Email credentials not configured in .env file');
            console.warn('   Set EMAIL_USER and EMAIL_PASSWORD to enable email notifications');
            return false;
        }

        transporter = nodemailer.createTransport(emailConfig);
        console.log('✅ Email service initialized');
        return true;
    } catch (error) {
        console.error('❌ Email service initialization error:', error.message);
        return false;
    }
}

// ===== Send Registration Confirmation Email =====
async function sendRegistrationConfirmationEmail(registration) {
    try {
        if (!transporter) {
            console.warn('⚠️  Email service not configured. Skipping email.');
            return false;
        }

        const emailContent = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 5px; }
        .content { background: #f8f9fa; padding: 20px; margin: 20px 0; border-radius: 5px; }
        .details { background: white; padding: 15px; border-left: 4px solid #667eea; margin: 10px 0; }
        .footer { text-align: center; color: #888; font-size: 12px; margin-top: 20px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 TechHub Hackathon 2026</h1>
            <p>Registration Confirmed!</p>
        </div>

        <div class="content">
            <h2>Hello ${registration.fullName},</h2>
            <p>Thank you for registering for <strong>TechHub Hackathon 2026</strong>! We're excited to have you join us.</p>
            
            <h3>Your Registration Details:</h3>
            <div class="details">
                <p><strong>Registration ID:</strong> #${registration.id}</p>
                <p><strong>Email:</strong> ${registration.email}</p>
                <p><strong>Phone:</strong> ${registration.phone}</p>
                <p><strong>College/Organization:</strong> ${registration.college}</p>
                <p><strong>Participation Type:</strong> ${registration.participationType.toUpperCase()}</p>
                ${registration.teamName ? `<p><strong>Team Name:</strong> ${registration.teamName}</p>` : ''}
                ${registration.teamSize ? `<p><strong>Team Size:</strong> ${registration.teamSize}</p>` : ''}
                <p><strong>Preferred Track:</strong> ${registration.preferredTrack}</p>
                <p><strong>Registration Date:</strong> ${new Date(registration.registeredAt).toLocaleString()}</p>
            </div>

            <h3>What's Next?</h3>
            <ul>
                <li>📅 Keep an eye on your email for upcoming event announcements</li>
                <li>📋 Problem statements will be released on April 1, 2026</li>
                <li>🔗 Join our Discord community for updates and discussions</li>
                <li>🎯 Prepare your team and start brainstorming ideas!</li>
            </ul>

            <h3>Important Dates:</h3>
            <ul>
                <li><strong>April 15, 2026:</strong> Pre-Hackathon Workshop</li>
                <li><strong>April 20, 2026:</strong> Hackathon Kickoff</li>
                <li><strong>April 20-21, 2026:</strong> 24-Hour Coding Marathon</li>
                <li><strong>April 21, 2026:</strong> Results & Awards Ceremony</li>
            </ul>

            <p style="text-align: center; margin-top: 30px;">
                <a href="https://techhub-hackathon.com" class="button">Visit Our Website</a>
            </p>

            <p>If you have any questions, feel free to reach out to us at <strong>support@techhub-hackathon.com</strong></p>
            
            <p>Best of luck! We can't wait to see your amazing solutions! 🎉</p>
        </div>

        <div class="footer">
            <p>&copy; 2026 TechHub Hackathon. All rights reserved.</p>
            <p>This is an automated email. Please do not reply directly.</p>
        </div>
    </div>
</body>
</html>
        `;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: registration.email,
            subject: `🎉 Registration Confirmed - TechHub Hackathon 2026 (ID: #${registration.id})`,
            html: emailContent
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(`✅ Confirmation email sent to ${registration.email} (Message ID: ${info.messageId})`);
        return true;
    } catch (error) {
        console.error(`❌ Error sending email to ${registration.email}:`, error.message);
        return false;
    }
}

// ===== Send Event Notification Email =====
async function sendEventNotificationEmail(email, subject, eventDetails) {
    try {
        if (!transporter) {
            console.warn('⚠️  Email service not configured. Skipping email.');
            return false;
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: subject,
            html: eventDetails
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(`✅ Event notification sent to ${email}`);
        return true;
    } catch (error) {
        console.error(`❌ Error sending event email:`, error.message);
        return false;
    }
}

// ===== Send Bulk Email =====
async function sendBulkEmail(emails, subject, htmlContent) {
    try {
        if (!transporter) {
            console.warn('⚠️  Email service not configured.');
            return 0;
        }

        let successCount = 0;
        
        for (const email of emails) {
            try {
                await transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: email,
                    subject: subject,
                    html: htmlContent
                });
                successCount++;
            } catch (err) {
                console.error(`Failed to send to ${email}:`, err.message);
            }
        }

        console.log(`✅ Bulk email sent to ${successCount}/${emails.length} recipients`);
        return successCount;
    } catch (error) {
        console.error('❌ Bulk email error:', error.message);
        return 0;
    }
}

module.exports = {
    initializeEmailService,
    sendRegistrationConfirmationEmail,
    sendEventNotificationEmail,
    sendBulkEmail
};
