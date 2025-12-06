'use server';

import { z } from 'zod';
import { ai } from '@/ai/genkit';
import { sendEmail as sendEmailService } from '@/lib/send-email';

const SendEmailSchema = z.object({
  to: z.string(),
  subject: z.string(),
  html: z.string(),
  replyTo: z.string().optional(),
});

const sendEmailTool = ai.defineTool(
  {
    name: 'sendEmail',
    description: 'Send an email',
    inputSchema: SendEmailSchema,
    outputSchema: z.void(),
  },
  async (options) => {
    await sendEmailService(options);
  }
);


const formSchema = z.object({
  modelType: z.string(),
  tasks: z.string(),
  viewType: z.string(),
  dataAmount: z.string(),
  budget: z.string(),
  name: z.string(),
  email: z.string().email(),
  company: z.string().optional(),
});

type SendEmailInput = z.infer<typeof formSchema>;

export async function sendEmail(data: SendEmailInput) {
  try {
    const validation = formSchema.safeParse(data);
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

    // This is a simple HTML template for the email.
    // In a real app, you would use a library like react-email for better templates.
    const emailHtml = `
      <h1>New Quote Request</h1>
      <p>You have received a new quote request with the following details:</p>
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

    await sendEmailTool({
        to: 'modesigns101@gmail.com',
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
