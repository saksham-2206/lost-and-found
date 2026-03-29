import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to your SMTP provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use an App Password for Gmail
  },
});

export async function sendOtpEmail(email: string, otp: string) {
  const isPlaceholder = !process.env.EMAIL_USER || process.env.EMAIL_USER === 'your-email@gmail.com';

  // Development Mode: Always log the OTP to the terminal clearly
  console.log(`\n================================`);
  console.log(`🛡️  VITB OTP SIMULATION`);
  console.log(`📧  Email: ${email}`);
  console.log(`🔑  OTP:   ${otp}`);
  console.log(`================================\n`);

  // Production Mode: Only try to send real email if credentials are NOT placeholders
  if (!isPlaceholder && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      await transporter.sendMail({
        from: `"VITB Lost & Found" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `${otp} is your VITB Verification Code`,
        html: `
          <div style="font-family: 'Outfit', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="color: #0070E3; text-align: center;">VITB Lost & Found</h2>
            <p style="font-size: 1.1rem; color: #1d1d1f;">Your verification code is ready.</p>
            <div style="background: #fbfbfd; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
              <span style="font-size: 2.5rem; font-weight: 900; letter-spacing: 0.2em; color: #0070E3;">${otp}</span>
            </div>
            <p style="color: #86868b; font-size: 0.9rem;">This code will expire in 10 minutes. If you didn't request this, you can safely ignore this email.</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
            <p style="font-size: 0.8rem; color: #a1a1a6; text-align: center;">Official Platform for VIT Bhopal University</p>
          </div>
        `,
      });
      console.log(`✅  Real email sent to ${email}`);
      return { success: true };
    } catch (error) {
      console.error('❌  Email failed to send:', error);
      return { success: false, error: 'Failed to send real email. Check server logs.' };
    }
  }

  return { success: true, simulated: true };
}
