const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'biswabedantsingh65@gmail.com', 
        pass: 'ywpvenydqgdfohre'
 
    },
    tls: {
        rejectUnauthorized: false
    }
});

const sendDashboardEmail = async (req, res) => {
    try {
        const { email, fileName, totalRows, insight, appUrl } = req.body;

        if (!email) {
            return res.status(400).json({ error: 'Email address is required' });
        }

        const mailOptions = {
            from: `"AI Insights PRO" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: `📊 Your Data Report: ${fileName}`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #080b14; color: #f8fafc; margin: 0; padding: 40px 20px;">
                    <div style="max-width: 600px; margin: 0 auto; background-color: #161a25; border: 1px solid #2a3143; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
                        
                        <div style="background: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%); padding: 30px; text-align: center;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 1px;">AI Insights PRO</h1>
                            <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0; font-size: 14px;">Automated Dashboard Report</p>
                        </div>

                        <div style="padding: 30px;">
                            <h2 style="color: #f8fafc; margin-top: 0; font-size: 20px;">Hello,</h2>
                            <p style="color: #94a3b8; font-size: 16px; line-height: 1.6;">Your interactive dashboard analysis for <strong>${fileName}</strong> has been successfully processed.</p>
                            
                            <div style="background-color: #080b14; border: 1px solid #2a3143; border-radius: 12px; padding: 20px; margin: 25px 0; display: flex; justify-content: space-between;">
                                <div style="text-align: center; width: 48%;">
                                    <p style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 5px 0;">Dataset</p>
                                    <p style="color: #f8fafc; font-size: 16px; font-weight: bold; margin: 0; word-break: break-all;">${fileName}</p>
                                </div>
                                <div style="width: 1px; background-color: #2a3143;"></div>
                                <div style="text-align: center; width: 48%;">
                                    <p style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 5px 0;">Records Analyzed</p>
                                    <p style="color: #3b82f6; font-size: 20px; font-weight: bold; margin: 0;">${totalRows.toLocaleString()}</p>
                                </div>
                            </div>

                            <div style="background-color: rgba(168, 85, 247, 0.1); border-left: 4px solid #a855f7; border-radius: 0 8px 8px 0; padding: 20px; margin-bottom: 30px;">
                                <h3 style="color: #a855f7; margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Primary AI Insight</h3>
                                <p style="color: #f8fafc; font-size: 15px; line-height: 1.6; margin: 0;">${insight || 'Upload your data and run a query to generate deep learning insights.'}</p>
                            </div>

                            <div style="text-align: center; margin-top: 40px;">
                                <a href="${appUrl}" style="background: linear-gradient(to right, #3b82f6, #2563eb); color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);">Launch Full Dashboard</a>
                            </div>
                        </div>

                        <div style="background-color: #080b14; padding: 20px; text-align: center; border-top: 1px solid #2a3143;">
                            <p style="color: #64748b; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} AI Insights PRO. All rights reserved.</p>
                            <p style="color: #64748b; font-size: 12px; margin: 5px 0 0 0;">This data is processed locally and securely.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: 'Dashboard sent successfully' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send email' });
    }
};

module.exports = { sendDashboardEmail };