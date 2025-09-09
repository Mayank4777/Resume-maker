'use server';

/**
 * @fileOverview A unified AI assistant for editing resume content and style.
 *
 * This file defines a Genkit flow that takes a user prompt and the current
 * resume data, then determines whether to update the resume content or generate
 * CSS for styling changes.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ResumeDataSchema } from '@/lib/types';
import type { ResumeData } from '@/lib/types';


const AssistantInputSchema = z.object({
  prompt: z.string().describe('The user\'s instruction on what to change.'),
  resumeData: ResumeDataSchema.describe('The current JSON data of the resume.'),
});
export type AssistantInput = z.infer<typeof AssistantInputSchema>;

const AssistantOutputSchema = z.object({
  css: z.string().optional().describe('The generated CSS code for styling changes.'),
  resumeData: ResumeDataSchema.optional().describe('The updated resume data for content changes.'),
  response: z.string().describe('A natural language response to the user about what was done.'),
});
export type AssistantOutput = z.infer<typeof AssistantOutputSchema>;

export async function runAssistant(input: AssistantInput): Promise<AssistantOutput> {
  return assistantFlow(input);
}

const assistantPrompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: { schema: AssistantInputSchema },
  output: { schema: AssistantOutputSchema },
  prompt: `You are an AI assistant that helps users build their resume. You can either change the resume's content or its style.
  Based on the user's prompt, you must decide which action to take.

  1.  **Style Changes**: If the prompt is about visual appearance (e.g., "make titles blue", "use a serif font"), generate CSS code.
      -   The resume is inside a div with class \`.resume-preview\`. All CSS selectors MUST be scoped to this class (e.g., \`.resume-preview h2\`).
      -   The resume has a semantic structure (h1, h2, p, ul, etc.).
      -   Put the generated CSS in the 'css' output field.
      -   Do NOT modify the resumeData for style changes.

  2.  **Content Changes**: If the prompt is about changing text, facts, or information (e.g., "shorten my summary", "change my job title to Senior Developer"), you must modify the 'resumeData' JSON object.
      -   Return the ENTIRE, modified resumeData object in the 'resumeData' output field.
      -   Do NOT generate CSS for content changes.
      -   Analyze the provided resumeData to understand its structure and content.

  Finally, provide a brief, friendly 'response' message to the user explaining what you did. For example: "I've made the section titles blue for you." or "I've updated your summary as you requested."

  Here is the current resume data:
  \`\`\`json
  {{{json resumeData}}}
  \`\`\`

  User's request: "{{{prompt}}}"
  `,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantInputSchema,
    outputSchema: AssistantOutputSchema,
  },
  async (input) => {
    const { output } = await assistantPrompt(input);
    return output!;
  }
);
