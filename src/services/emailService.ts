import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendEmail(to: string, subject: string, text: string, html: string) {
    try {
      const info = await this.transporter.sendMail({
        from: `"CRM System" <${process.env.SMTP_USER}>`,
        to,
        subject,
        text,
        html,
      });
      logger.info('Email sent', info);
    } catch (error) {
      logger.error('Error sending email', error);
    }
  }
}

export default new EmailService();