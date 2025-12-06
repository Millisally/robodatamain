'use server';

import { z } from 'zod';
import {ai} from '@/ai/genkit';

const sendEmailSchema = z.object({
  modelType: z.string(),
  tasks: z.string(),
  viewType: z.string(),
  dataAmount: z.string(),
  budget: z.string(),
  name: z.string(),
  email: z.string().email(),
  company: z.string().optional(),
});

type SendEmailInput = z.infer<typeof sendEmailSchema>;

export async function sendEmail(data: SendEmailInput) {
  try {
    const validation = sendEmailSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, message: 'Invalid form data.' };
    }

    const {
      name,
      email,
      company,
      modelType,
      tasks,
      viewType,
      dataAmount,
      budget,
    } = validation.data;

    const textBody = `
New Quote Request:

Name: ${name}
Email: ${email}
Company: ${company || 'N/A'}
Model Type: ${modelType}
Tasks: ${tasks}
View Type: ${viewType}
Data Amount: ${dataAmount}
Budget: ${budget}
    `;

    // Using HTML for better formatting in email clients, but keeping it simple.
    const emailHtml = `
      <p>New Quote Request:</p>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Company:</strong> ${company || 'N/A'}</li>
        <li><strong>Model Type:</strong> ${modelType}</li>
        <li><strong>Tasks:</strong> ${tasks}</li>
        <li><strong>View Type:</strong> ${viewType}</li>
        <li><strong>Data Amount:</strong> ${dataAmount}</li>
        <li><strong>Budget:</strong> ${budget}</li>
      </ul>
    `;


    await ai.internal.sendEmail({
        to: 'kuafund@gmail.com',
        subject: `New Quote Request from ${name}`,
        html: emailHtml,
        replyTo: email,
    });

    return { success: true, message: 'Email sent successfully.' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
