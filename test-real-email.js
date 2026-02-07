// test-real-email.js
require('dotenv').config();

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const TARGET_EMAIL = 'sabrinka.k@gmail.com';

async function testRealEmail() {
    console.log(`Testing real email delivery to: ${TARGET_EMAIL}`);

    if (!RESEND_API_KEY) {
        console.error('ERROR: RESEND_API_KEY is missing');
        return;
    }

    const payload = {
        from: 'onboarding@resend.dev',
        to: TARGET_EMAIL,
        subject: 'בדקת מערכת - RestoBot',
        html: `
            <div dir="rtl">
                <h1>בדיקה עבור Sabrinka</h1>
                <p>אם המייל הזה הגיע, סימן שהמערכת מחוברת תקין ל-Resend.</p>
                <p>זמן שליחה: ${new Date().toLocaleString('he-IL')}</p>
            </div>
        `
    };

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        console.log('--- Resend Response ---');
        console.log('Status:', response.status);
        console.log('Body:', JSON.stringify(data, null, 2));

        if (response.status === 200) {
            console.log('\n✅ ה-API של Resend החזיר הצלחה.');
            console.log('אם המייל לא הגיע לתיבת הדואר:');
            console.log('1. בדקו בתיקיית ספאם (Spam).');
            console.log('2. ב-Resend Free, בדרך כלל ניתן לשלוח מיילים רק לכתובת איתה נרשמתם.');
        }
    } catch (error) {
        console.error('Fetch Error:', error.message);
    }
}

testRealEmail();
