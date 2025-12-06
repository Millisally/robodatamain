import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {SendEmailOptions, sendEmail} from '@/lib/send-email';

export const ai = genkit({
  plugins: [
    googleAI(),
    {
      name: 'custom-send-email',
      define: (core) => {
        core.internal.sendEmail = async (
          options: SendEmailOptions
        ): Promise<void> => {
          return sendEmail(options);
        };
      },
    },
  ],
  model: 'googleai/gemini-2.5-flash',
});
