'use server';

/**
 * @fileOverview AI-powered summary generation for resumes.
 *
 * This file defines a Genkit flow that takes a user's resume data and
 * generates a professional summary based on it.
 */

import { ai } from '@/ai/genkit';
import { ResumeData } from '@/lib/types';
import { z } from 'genkit';

// We can't pass the full ResumeData type to the schema because it has `any` types for skills.
// Zod schemas need to be more specific. Let's create a specific input type for the flow.
const GenerateSummaryInputSchema = z.object({
  experience: z.array(z.object({
    role: z.string(),
    company: z.string(),
    description: z.string(),
  })),
  skills: z.array(z.object({ value: z.string() })),
  projects: z.array(z.object({
    name: z.string(),
    description: z.string(),
  })),
  achievements: z.array(z.object({ value: z.string() })),
  personalInfo: z.object({
    name: z.string(),
    role: z.string().optional(),
  }),
  customSections: z.array(z.object({
    title: z.string(),
    content: z.string(),
  })).optional(),
});
export type GenerateSummaryInput = z.infer<typeof GenerateSummaryInputSchema>;

const GenerateSummaryOutputSchema = z.object({
  summary: z.string().describe('The generated professional summary.'),
});
export type GenerateSummaryOutput = z.infer<typeof GenerateSummaryOutputSchema>;

export async function generateSummary(input: GenerateSummaryInput): Promise<GenerateSummaryOutput> {
  return generateSummaryFlow(input);
}

const generateSummaryPrompt = ai.definePrompt({
  name: 'generateSummaryPrompt',
  input: { schema: GenerateSummaryInputSchema },
  output: { schema: GenerateSummaryOutputSchema },
  prompt: `You are an expert resume writer. Based on the following professional experience, skills, projects, achievements, and custom sections, write a concise and compelling professional summary (2-4 sentences) for a person named {{personalInfo.name}}.

  Experience:
  {{#each experience}}
  - Role: {{role}} at {{company}}
    Description: {{description}}
  {{/each}}

  Skills:
  {{#each skills}}
  - {{value}}
  {{/each}}
  
  Projects:
  {{#each projects}}
  - Project: {{name}}
    Description: {{description}}
  {{/each}}

  Achievements:
  {{#each achievements}}
  - {{value}}
  {{/each}}

  {{#if customSections}}
  Other Information:
  {{#each customSections}}
  - {{title}}: {{content}}
  {{/each}}
  {{/if}}

  Generated Summary:`,
});

const generateSummaryFlow = ai.defineFlow(
  {
    name: 'generateSummaryFlow',
    inputSchema: GenerateSummaryInputSchema,
    outputSchema: GenerateSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await generateSummaryPrompt(input);
    return output!;
  }
);
