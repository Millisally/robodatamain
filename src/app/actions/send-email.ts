'use server';

import { z } from 'zod';
import { sendEmail as sendEmailService } from '@/lib/send-email';

const formSchema = z.object({
  modelType: z.string().min(1, { message: 'Please describe your model type.' }),
  tasks: z.string().min(1, { message: 'Please describe the tasks needed.' }),
  viewType: z.enum([
    'Egocentric (POV)',
    'Hands-only',
    'Multi-angle',
    'Full scene view',
    'Not sure yet',
  ]),
  dataAmount: z.enum([
    '<50 hours',
    '50-200 hours',
    '200-1,000 hours',
    '1,000+ hours',
  ]),
  budget: z.enum(['<$5k', '$5k-$20k', '$20k-$100k', '$100k+']),
  name: z.string().min(2, { message: 'Name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  company: z.string().optional(),
});

type SendEmailInput = z.infer<typeof formSchema>;

export async function sendEmail(data: SendEmailInput) {
  try {
    const validation = formSchema.safeParse(data);
    if (!validation.success) {
      // Taking the first error, but you could aggregate them
      const firstError = validation.error.errors[0];
      return { success: false, message: firstError?.message || 'Invalid form data.' };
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

    await sendEmailService({
      to: 'kuafund@gmail.com',
      from: 'onboarding@resend.dev',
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
