'use server';

/**
 * @fileOverview AI-powered CSS generation for resume styling.
 *
 * This file defines a Genkit flow that takes a user's natural language prompt
 * and generates CSS to style their resume.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStyleInputSchema = z.object({
  prompt: z.string().describe('The natural language prompt describing the desired style changes.'),
});
export type GenerateStyleInput = z.infer<typeof GenerateStyleInputSchema>;

const GenerateStyleOutputSchema = z.object({
  css: z.string().describe('The generated CSS code.'),
});
export type GenerateStyleOutput = z.infer<typeof GenerateStyleOutputSchema>;

export async function generateStyle(input: GenerateStyleInput): Promise<GenerateStyleOutput> {
  return generateStyleFlow(input);
}

const generateStylePrompt = ai.definePrompt({
  name: 'generateStylePrompt',
  input: { schema: GenerateStyleInputSchema },
  output: { schema: GenerateStyleOutputSchema },
  prompt: `You are an AI assistant that generates CSS code to style an HTML resume.
  The resume is contained within a div with the class \`resume-preview\`.
  All selectors must be scoped within this \`.resume-preview\` class to avoid affecting other parts of the page.
  For example, to style all h2 elements, use \`.resume-preview h2\`.
  
  The resume has a clear semantic structure. You can target elements like:
  - h1, h2, h3: For the main name and section titles.
  - p: For body text and descriptions.
  - ul, li: For lists of skills or experience bullet points.
  - header, section, main: For overall layout.

  User's style request: "{{{prompt}}}"

  Based on this request, generate a snippet of CSS code.
  IMPORTANT: Only output the raw CSS code. Do not include any markdown, explanations, or the \`css\` language identifier.
  `,
});

const generateStyleFlow = ai.defineFlow(
  {
    name: 'generateStyleFlow',
    inputSchema: GenerateStyleInputSchema,
    outputSchema: GenerateStyleOutputSchema,
  },
  async (input) => {
    const { output } = await generateStylePrompt(input);
    return output!;
  }
);
