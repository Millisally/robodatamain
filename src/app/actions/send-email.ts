'use server';

import { z } from 'zod';
import {ai} from '@/ai/genkit';
import { render } from '@react-email/render';
import { Email } from '@/components/emails/quote-request';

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

    const emailHtml = render(
      <Email
        name={name}
        email={email}
        company={company}
        modelType={modelType}
        tasks={tasks}
        viewType={viewType}
        dataAmount={dataAmount}
        budget={budget}
      />
    );

    await ai.internal.sendEmail({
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
