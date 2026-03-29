import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import Mail from 'nodemailer/lib/mailer';

@Injectable()
export class EmailService {
  private transporter: Mail;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('EMAIL_HOST'),
      port: this.configService.get<number>('EMAIL_PORT'),
      secure: this.configService.get<boolean>('EMAIL_SECURE'), // true for 465, false for other ports
      auth: {
        user: this.configService.get<string>('EMAIL_USER'),
        pass: this.configService.get<string>('EMAIL_PASSWORD'),
      },
    });
  }

  async sendRegistrationConfirmation(to: string, name: string, churchName: string, churchId: string): Promise<void> {
    const mailOptions = {
      from: this.configService.get<string>('EMAIL_FROM'),
      to: to,
      subject: 'Welcome to The Digital Headmaster!',
      html: `
        <p>Dear ${name},</p>
        <p>Welcome to The Digital Headmaster! We are thrilled to have you and your church, <strong>${churchName}</strong>, on board.</p>
        <p>Your Church ID is: <strong>${churchId}</strong>. Please keep this for your records.</p>
        <p>You can now log in and start managing your church.</p>
        <p>Best regards,</p>
        <p>The Digital Headmaster Team</p>
      `,
    };

    await this.transporter.sendMail(mailOptions);
  }
}
