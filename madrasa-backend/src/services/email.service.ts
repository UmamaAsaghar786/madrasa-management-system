import nodemailer from "nodemailer";
import { env } from "../config/env";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: env.EMAIL_USER, pass: env.EMAIL_PASS },
});

export const emailService = {
  async sendOtpEmail(toEmail: string, otpCode: string): Promise<void> {
    try {
      await transporter.sendMail({
        from: `"Madrasa Farooq-e-Azam" <${env.EMAIL_USER}>`,
        to: toEmail,
        subject: "آپ کا تصدیقی کوڈ - Madrasa Login OTP",
        text: `Your verification code is: ${otpCode}. This code expires in 10 minutes.`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; direction: rtl; text-align: right;">
            <h2 style="color: #3d705a; text-align: center;">مدرسہ فاروق اعظم — تصدیقی کوڈ</h2>
            <p style="font-size: 15px; color: #374151;">السلام علیکم،</p>
            <p style="font-size: 15px; color: #374151;">آپ کا لاگ ان / پاس ورڈ کی تصدیق کا او ٹی پی کوڈ درج ذیل ہے:</p>
            <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #3d705a; padding: 18px; background: #FCFAF5; border-radius: 8px; text-align: center; direction: ltr; margin: 20px 0;">
              ${otpCode}
            </div>
            <p style="color: #6b7280; font-size: 13px; margin-top: 16px;">یہ کوڈ ۱۰ منٹ کے لیے کارآمد ہے۔ برائے مہربانی اپنا کوڈ کسی سے شیئر نہ کریں۔</p>
          </div>
        `,
      });
      console.log(`✉️ OTP email successfully sent to ${toEmail}`);
    } catch (error) {
      console.error("❌ Failed to send OTP email:", error);
      throw new Error("Failed to send verification email");
    }
  },
};