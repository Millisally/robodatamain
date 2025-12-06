import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface SendEmailOptions {
    to: string;
    subject: string;
    html: string;
    replyTo?: string;
}

export async function sendEmail(options: SendEmailOptions) {
  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: options.to,
      subject: options.subject,
      html: options.html,
      reply_to: options.replyTo,
    });
  } catch (error) {
    console.error('Email sending failed:', error);
    // Depending on your error handling strategy, you might want to re-throw the error
    // or handle it gracefully.
    throw new Error('Failed to send email.');
  }
}
