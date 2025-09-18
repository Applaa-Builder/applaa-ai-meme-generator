import { Platform } from 'react-native';

interface AIResponse {
  completion: string;
}

// Mock data for AI responses
const mockMemeTexts = [
  'When your code finally works on the first try.',
  'My face when I see a new JavaScript framework.',
  'Debugging: The art of removing bugs, only to add new ones.',
  'Me trying to explain my code to my rubber duck.',
  'That feeling when you merge to main on a Friday afternoon.',
];

const mockMemeIdeas = [
  'Developer life',
  'Coding memes',
  'Work from home fails',
  'Coffee break thoughts',
  'Infinite loop struggles',
];

export async function generateMemeText(prompt: string): Promise<string[]> {
  console.log(`Mock AI: Generating meme text for prompt: ${prompt}`);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return [mockMemeTexts[Math.floor(Math.random() * mockMemeTexts.length)]];
}

export async function generateMemeIdeas(theme?: string): Promise<string[]> {
  console.log(`Mock AI: Generating meme ideas for theme: ${theme || 'general'}`);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  const shuffled = [...mockMemeIdeas].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
}