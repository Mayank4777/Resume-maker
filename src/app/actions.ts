'use server';

import { enhanceText } from '@/ai/flows/ai-content-enhancement';
import { generateSummary } from '@/ai/flows/ai-summary-generation';
import { generateStyle } from '@/ai/flows/ai-style-generation';
import { editContent } from '@/ai/flows/ai-content-editor';
import { runAssistant } from '@/ai/flows/ai-assistant';
import type { ResumeData } from '@/lib/types';
import { z } from 'zod';
import htmlToDocx from 'html-to-docx';

const enhanceInputSchema = z.string().min(1, 'Text cannot be empty.');

export async function enhanceWithAI(text: string): Promise<{
  success: boolean;
  data?: string;
  error?: string;
}> {
  try {
    const validatedText = enhanceInputSchema.parse(text);
    const result = await enhanceText({ text: validatedText });
    if (result.enhancedText) {
      return { success: true, data: result.enhancedText };
    }
    return { success: false, error: 'Failed to enhance text.' };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    console.error('AI Enhancement Error:', error);
    return { success: false, error: 'An unexpected error occurred while enhancing text.' };
  }
}

export async function generateSummaryWithAI(resumeData: ResumeData): Promise<{
  success: boolean;
  data?: string;
  error?: string;
}> {
  try {
    const validSkills = resumeData.skills.filter(skill => typeof skill.value === 'string' && skill.value.trim() !== '');

    const result = await generateSummary({
      personalInfo: resumeData.personalInfo,
      experience: resumeData.experience,
      skills: validSkills,
      projects: resumeData.projects,
    });
    
    if (result.summary) {
      return { success: true, data: result.summary };
    }
    return { success: false, error: 'Failed to generate summary.' };
  } catch (error) {
    console.error('AI Summary Generation Error:', error);
    return { success: false, error: 'An unexpected error occurred while generating the summary.' };
  }
}

export async function generateStyleWithAI(prompt: string): Promise<{
  success: boolean;
  data?: string;
  error?: string;
}> {
  try {
    const result = await generateStyle({ prompt });
    if (result.css) {
      return { success: true, data: result.css };
    }
    return { success: false, error: 'Failed to generate style.' };
  } catch (error) {
    console.error('AI Style Generation Error:', error);
    return { success: false, error: 'An unexpected error occurred while generating the style.' };
  }
}

export async function editContentWithAI(text: string, prompt: string): Promise<{
  success: boolean;
  data?: string;
  error?: string;
}> {
  try {
    const result = await editContent({ text, prompt });
    if (result.editedText) {
      return { success: true, data: result.editedText };
    }
    return { success: false, error: 'Failed to edit content.' };
  } catch (error) {
    console.error('AI Content Editing Error:', error);
    return { success: false, error: 'An unexpected error occurred while editing content.' };
  }
}

export async function runAssistantWithAI(prompt: string, resumeData: ResumeData): Promise<{
  success: boolean;
  data?: { css?: string; resumeData?: ResumeData; response: string; };
  error?: string;
}> {
  try {
    const result = await runAssistant({ prompt, resumeData });
    if (result) {
      return { success: true, data: result };
    }
    return { success: false, error: 'Failed to run AI assistant.' };
  } catch (error) {
    console.error('AI Assistant Error:', error);
    return { success: false, error: 'An unexpected error occurred with the AI assistant.' };
  }
}


export async function generateDocx(htmlContent: string): Promise<{
  success: boolean;
  data?: string; // base64 encoded docx
  error?: string;
}> {
  try {
    const fileBuffer = await htmlToDocx(htmlContent, undefined, {
      orientation: 'portrait',
      margins: {
        top: 720,
        right: 720,
        bottom: 720,
        left: 720,
      },
    });

    if (fileBuffer instanceof Buffer) {
        return { success: true, data: fileBuffer.toString('base64') };
    }

    return { success: false, error: 'Generated file was not in the expected format.'}
    
  } catch (error) {
    console.error('DOCX Generation Error:', error);
    return { success: false, error: 'An unexpected error occurred while generating the document.' };
  }
}
