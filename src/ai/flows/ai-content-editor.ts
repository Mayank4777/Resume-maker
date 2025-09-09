
'use server';

/**
 * @fileOverview AI-powered content editing for resumes.
 *
 * This file defines a Genkit flow that takes a piece of text and a user's
 * prompt, then edits the text based on the given instructions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EditContentInputSchema = z.object({
  text: z.string().describe('The text to be edited.'),
  prompt: z.string().describe('The user\'s instruction on how to edit the text.'),
});
export type EditContentInput = z.infer<typeof EditContentInputSchema>;

const EditContentOutputSchema = z.object({
  editedText: z.string().describe('The edited version of the input text.'),
});
export type EditContentOutput = z.infer<typeof EditContentOutputSchema>;

export async function editContent(input: EditContentInput): Promise<EditContentOutput> {
  return editContentFlow(input);
}

const editContentPrompt = ai.definePrompt({
  name: 'editContentPrompt',
  input: {schema: EditContentInputSchema},
  output: {schema: EditContentOutputSchema},
  prompt: `You are an expert resume editor. Your task is to revise the following text based on the user's request.
  Do not add any preamble or explanation, just provide the edited text.

  Original Text:
  "{{{text}}}"

  User's instruction:
  "{{{prompt}}}"

  Edited Text:`,
});

const editContentFlow = ai.defineFlow(
  {
    name: 'editContentFlow',
    inputSchema: EditContentInputSchema,
    outputSchema: EditContentOutputSchema,
  },
  async input => {
    const {output} = await editContentPrompt(input);
    return output!;
  }
);
