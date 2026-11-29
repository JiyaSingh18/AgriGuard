import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from './config';
import { hasGeminiApiKey } from './publicSite';

export class GeminiNotConfiguredError extends Error {
  constructor() {
    super('Gemini chat is not available on this public site because no API key is configured.');
    this.name = 'GeminiNotConfiguredError';
  }
}

function getModel() {
  if (!hasGeminiApiKey()) {
    throw new GeminiNotConfiguredError();
  }
  const genAI = new GoogleGenerativeAI(config.GEMINI_API_KEY);
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash-002' });
}

export async function analyzeImage(imageBase64: string, mimeType: string, instruction?: string) {
  try {
    const model = getModel();
    
    const result = await model.generateContent([
      instruction
        ? `${config.AGRICULTURE_EXPERT_PROMPT}\n${instruction}`
        : config.AGRICULTURE_EXPERT_PROMPT,
      {
        inlineData: {
          mimeType,
          data: imageBase64.split(',')[1]
        }
      }
    ]);

    const response = await result.response;
    return response.text();
  } catch (error) {
    if (error instanceof GeminiNotConfiguredError) {
      throw error;
    }
    console.error('Error analyzing image:', error);
    throw new Error('Failed to analyze image. Please check your API key and try again.');
  }
}

export async function generateTextResponse(prompt: string) {
  try {
    const model = getModel();
    
    const result = await model.generateContent([
      config.AGRICULTURE_EXPERT_PROMPT,
      prompt
    ]);

    const response = await result.response;
    return response.text();
  } catch (error) {
    if (error instanceof GeminiNotConfiguredError) {
      throw error;
    }
    console.error('Error generating text response:', error);
    throw new Error('Failed to generate response. Please check your API key and try again.');
  }
} 