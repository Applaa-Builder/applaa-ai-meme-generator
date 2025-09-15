import { Platform } from 'react-native';

interface AIResponse {
  completion: string;
}

export async function generateMemeText(prompt: string): Promise<string[]> {
  try {
    const response = await fetch('https://toolkit.rork.com/text/llm/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'system',
            content: 'You are a hilarious meme generator assistant. Create short, witty, and funny text for memes. Keep responses concise and appropriate for all audiences. Return ONLY a JSON array of strings, with each string being a text field for the meme. Do not include any other text or formatting.',
          },
          {
            role: 'user',
            content: `Generate funny text for a meme about: ${prompt}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate meme text');
    }

    const data: AIResponse = await response.json();
    
    // Clean the completion string and parse as JSON
    let cleanedCompletion = data.completion.trim();
    
    // Remove any markdown formatting
    if (cleanedCompletion.startsWith('```json')) {
      cleanedCompletion = cleanedCompletion.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }
    if (cleanedCompletion.startsWith('```')) {
      cleanedCompletion = cleanedCompletion.replace(/```\n?/, '').replace(/\n?```$/, '');
    }
    
    try {
      const textArray = JSON.parse(cleanedCompletion);
      if (Array.isArray(textArray)) {
        return textArray.filter(text => typeof text === 'string' && text.trim().length > 0);
      }
      // If it's not an array but a string, return it as a single-item array
      return [cleanedCompletion];
    } catch (e) {
      // If parsing fails, try to extract text from the response
      const lines = cleanedCompletion.split('\n').filter(line => line.trim().length > 0);
      if (lines.length > 0) {
        return lines.slice(0, 3); // Return up to 3 lines
      }
      return ['Add your text here'];
    }
  } catch (error) {
    console.error('Error generating meme text:', error);
    return ['Add your text here'];
  }
}

export async function generateMemeIdeas(theme?: string): Promise<string[]> {
  try {
    const themePrompt = theme ? `related to ${theme}` : '';
    
    const response = await fetch('https://toolkit.rork.com/text/llm/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'system',
            content: 'You are a creative meme idea generator. Generate short, catchy meme ideas that would be popular on social media. Return ONLY a JSON array of strings with 5 short meme ideas. Each idea should be 3-6 words maximum. Do not include any other text or formatting.',
          },
          {
            role: 'user',
            content: `Generate 5 funny meme ideas ${themePrompt}. Keep them short and catchy.`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate meme ideas');
    }

    const data: AIResponse = await response.json();
    
    // Clean the completion string and parse as JSON
    let cleanedCompletion = data.completion.trim();
    
    // Remove any markdown formatting
    if (cleanedCompletion.startsWith('```json')) {
      cleanedCompletion = cleanedCompletion.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }
    if (cleanedCompletion.startsWith('```')) {
      cleanedCompletion = cleanedCompletion.replace(/```\n?/, '').replace(/\n?```$/, '');
    }
    
    try {
      const ideasArray = JSON.parse(cleanedCompletion);
      if (Array.isArray(ideasArray)) {
        return ideasArray
          .filter(idea => typeof idea === 'string' && idea.trim().length > 0)
          .slice(0, 5); // Ensure we only return 5 ideas
      }
      // If it's not an array, try to split by common delimiters
      const ideas = cleanedCompletion.split(/[,\n]/).map(idea => idea.trim()).filter(idea => idea.length > 0);
      return ideas.slice(0, 5);
    } catch (e) {
      // If parsing fails, return fallback ideas
      return [
        'Monday mood',
        'Coffee addiction',
        'Weekend plans',
        'Work from home',
        'Social media life'
      ];
    }
  } catch (error) {
    console.error('Error generating meme ideas:', error);
    return [
      'Monday mood',
      'Coffee addiction', 
      'Weekend plans',
      'Work from home',
      'Social media life'
    ];
  }
}