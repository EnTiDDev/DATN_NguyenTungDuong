import { env } from '../config/env';
import { mailTransporter } from '../config/mail';

export const mailService = {
  async sendMail(to: string, subject: string, html: string) {
    if (!env.MAIL_USER || !env.MAIL_PASS) {
      console.log(`[MAIL DEMO] To: ${to} | Subject: ${subject} | ${html.replace(/<[^>]+>/g, ' ')}`);
      return { demo: true };
    }
    return mailTransporter.sendMail({ from: env.MAIL_FROM, to, subject, html });
  },
  async sendOtp(to: string, otp: string) {
    return this.sendMail(to, 'Mã OTP EASY INVEST', `<p>Mã OTP của bạn là <b>${otp}</b>. Mã có hiệu lực trong 10 phút.</p>`);
  }
};
