'use server';

/**
 * @fileOverview AI-powered content enhancement for resume creation.
 *
 * This file defines a Genkit flow that takes user-provided text and enhances it
 * to improve wording and overall impact for a resume.
 *
 * @exports enhanceText - The main function to enhance the input text.
 * @exports EnhanceTextInput - The input type for the enhanceText function.
 * @exports EnhanceTextOutput - The output type for the enhanceText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceTextInputSchema = z.object({
  text: z.string().describe('The text to be enhanced.'),
});
export type EnhanceTextInput = z.infer<typeof EnhanceTextInputSchema>;

const EnhanceTextOutputSchema = z.object({
  enhancedText: z.string().describe('The enhanced version of the input text.'),
});
export type EnhanceTextOutput = z.infer<typeof EnhanceTextOutputSchema>;

export async function enhanceText(input: EnhanceTextInput): Promise<EnhanceTextOutput> {
  return enhanceTextFlow(input);
}

const enhanceTextPrompt = ai.definePrompt({
  name: 'enhanceTextPrompt',
  input: {schema: EnhanceTextInputSchema},
  output: {schema: EnhanceTextOutputSchema},
  prompt: `You are an AI assistant specialized in enhancing text for resumes.
  Your goal is to improve the wording and suggest improvements to more effectively
  present the user's qualifications, skills, and experiences.

  Original Text: {{{text}}}

  Enhanced Text:`,
});

const enhanceTextFlow = ai.defineFlow(
  {
    name: 'enhanceTextFlow',
    inputSchema: EnhanceTextInputSchema,
    outputSchema: EnhanceTextOutputSchema,
  },
  async input => {
    const {output} = await enhanceTextPrompt(input);
    return output!;
  }
);
