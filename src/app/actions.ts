'use server';

import { enhanceText } from '@/ai/flows/ai-content-enhancement';
import { z } from 'zod';

const inputSchema = z.string().min(1, 'Text cannot be empty.');

export async function enhanceWithAI(text: string): Promise<{
  success: boolean;
  data?: string;
  error?: string;
}> {
  try {
    const validatedText = inputSchema.parse(text);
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
