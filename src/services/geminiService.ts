import { aiAPI } from '../lib/api';

export const generateDescription = async (softwareName: string, keywords: string): Promise<string> => {
  try {
    const response = await aiAPI.generateDescription(softwareName, keywords);
    return response.description;
  } catch (error) {
    console.error('Error generating description:', error);
    throw error;
  }
};
