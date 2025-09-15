import { Platform } from 'react-native';
import { Meme, MemeTemplate, MemeChallenge } from '@/types/meme';
import { mockMemes, mockTemplates, mockChallenges } from '@/mocks/memeData';

// Base API URL - replace with your actual API endpoint in production
const API_URL = 'https://api.yourmemeapp.com';

// Simulate network delay for development
const SIMULATE_DELAY = true;
const DELAY_MS = 500; // Reduced delay for better UX

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Error handling helper
const handleApiError = (error: any) => {
  console.error('API Error:', error);
  throw error;
}

// Enhanced mock data with more realistic behavior
let memesCache = [...mockMemes];
let templatesCache = [...mockTemplates];
let challengesCache = [...mockChallenges];

// Simulate API calls with enhanced mock data for now
// In production, replace these with actual API calls

export async function fetchMemes(): Promise<Meme[]> {
  try {
    // Simulate network request
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production, replace with:
    // const response = await fetch(`${API_URL}/memes`);
    // if (!response.ok) throw new Error(`API error: ${response.status}`);
    // return await response.json();
    
    // Add some randomness to simulate dynamic content
    const shuffled = [...memesCache].sort(() => Math.random() - 0.5);
    return shuffled;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchTrendingMemes(): Promise<Meme[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // Sort by likes and add some randomness to simulate trending algorithm
    const trending = [...memesCache]
      .sort((a, b) => b.likes - a.likes)
      .map(meme => ({
        ...meme,
        likes: meme.likes + Math.floor(Math.random() * 10), // Simulate growing likes
      }));
    
    return trending;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchPersonalizedMemes(userId: string): Promise<Meme[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production, this would use user preferences to personalize
    // For now, return a personalized mix based on user activity
    const personalized = [...memesCache]
      .sort(() => Math.random() - 0.5)
      .map(meme => ({
        ...meme,
        // Simulate personalization score
        personalizedScore: Math.random(),
      }))
      .sort((a, b) => (b as any).personalizedScore - (a as any).personalizedScore);
    
    return personalized;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchTemplates(): Promise<MemeTemplate[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production:
    // const response = await fetch(`${API_URL}/templates`);
    // if (!response.ok) throw new Error(`API error: ${response.status}`);
    // return await response.json();
    
    return templatesCache;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchTemplatesByCategory(category: string): Promise<MemeTemplate[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    if (category === 'all') {
      return templatesCache;
    }
    
    return templatesCache.filter(template => template.category === category);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchChallenges(): Promise<MemeChallenge[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production:
    // const response = await fetch(`${API_URL}/challenges`);
    // if (!response.ok) throw new Error(`API error: ${response.status}`);
    // return await response.json();
    
    // Update challenge participation counts to simulate activity
    const updatedChallenges = challengesCache.map(challenge => ({
      ...challenge,
      participants: challenge.participants + Math.floor(Math.random() * 5),
    }));
    
    challengesCache = updatedChallenges;
    return updatedChallenges;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchChallenge(id: string): Promise<MemeChallenge | null> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    const challenge = challengesCache.find(c => c.id === id);
    return challenge || null;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchChallengeSubmissions(challengeId: string): Promise<Meme[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    return memesCache.filter(meme => meme.challengeId === challengeId);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function createMeme(memeData: Partial<Meme>): Promise<Meme> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production:
    // const response = await fetch(`${API_URL}/memes`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(memeData)
    // });
    // if (!response.ok) throw new Error(`API error: ${response.status}`);
    // return await response.json();
    
    // Create a new meme with mock data
    const newMeme: Meme = {
      id: Date.now().toString(),
      templateId: memeData.templateId || '',
      imageUrl: memeData.imageUrl || '',
      texts: memeData.texts || [],
      createdAt: Date.now(),
      userId: memeData.userId || 'user1',
      username: memeData.username || 'MemeCreator',
      likes: 0,
      comments: 0,
      shares: 0,
      challengeId: memeData.challengeId,
      isChallenge: !!memeData.challengeId,
    };
    
    // Add to cache to simulate persistence
    memesCache.unshift(newMeme);
    
    return newMeme;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function likeMeme(memeId: string): Promise<void> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS / 2); // Faster for likes
    
    // In production:
    // const response = await fetch(`${API_URL}/memes/${memeId}/like`, {
    //   method: 'POST'
    // });
    // if (!response.ok) throw new Error(`API error: ${response.status}`);
    
    // Update cache to simulate like
    const memeIndex = memesCache.findIndex(meme => meme.id === memeId);
    if (memeIndex !== -1) {
      memesCache[memeIndex].likes += 1;
    }
  } catch (error) {
    return handleApiError(error);
  }
}

export async function fetchUserMemes(userId: string): Promise<Meme[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production:
    // const response = await fetch(`${API_URL}/users/${userId}/memes`);
    // if (!response.ok) throw new Error(`API error: ${response.status}`);
    // return await response.json();
    
    return memesCache.filter(meme => meme.userId === userId);
  } catch (error) {
    return handleApiError(error);
  }
}

// Additional API functions for enhanced functionality

export async function searchMemes(query: string): Promise<Meme[]> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    const searchResults = memesCache.filter(meme => 
      meme.texts.some(text => 
        text.toLowerCase().includes(query.toLowerCase())
      ) || meme.username.toLowerCase().includes(query.toLowerCase())
    );
    
    return searchResults;
  } catch (error) {
    return handleApiError(error);
  }
}

export async function reportMeme(memeId: string, reason: string): Promise<void> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production, this would send a report to moderation
    console.log(`Reported meme ${memeId} for: ${reason}`);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function followUser(userId: string): Promise<void> {
  try {
    if (SIMULATE_DELAY) await delay(DELAY_MS);
    
    // In production, this would create a follow relationship
    console.log(`Following user ${userId}`);
  } catch (error) {
    return handleApiError(error);
  }
}