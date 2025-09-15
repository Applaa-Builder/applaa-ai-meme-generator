import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Meme, MemeTemplate, UserStats, MemeChallenge } from '@/types/meme';
import { 
  fetchMemes, 
  fetchTemplates, 
  fetchChallenges,
  fetchTrendingMemes,
  fetchPersonalizedMemes,
  createMeme as apiCreateMeme,
  likeMeme as apiLikeMeme,
  fetchUserMemes
} from '@/services/apiService';

interface MemeState {
  // Data
  memes: Meme[];
  templates: MemeTemplate[];
  challenges: MemeChallenge[];
  userMemes: Meme[];
  userStats: UserStats;
  currentTemplate: MemeTemplate | null;
  
  // UI state
  isLoading: {
    memes: boolean;
    templates: boolean;
    challenges: boolean;
    userMemes: boolean;
    creating: boolean;
  };
  error: {
    memes: string | null;
    templates: string | null;
    challenges: string | null;
    userMemes: string | null;
    creating: string | null;
  };
  
  // Actions
  fetchMemes: () => Promise<void>;
  fetchTrendingMemes: () => Promise<void>;
  fetchPersonalizedMemes: () => Promise<void>;
  fetchTemplates: () => Promise<void>;
  fetchChallenges: () => Promise<void>;
  fetchUserMemes: (userId: string) => Promise<void>;
  setCurrentTemplate: (template: MemeTemplate | null) => void;
  addMeme: (memeData: Partial<Meme>) => Promise<Meme>;
  likeMeme: (memeId: string) => Promise<void>;
  updateUserStats: (stats: Partial<UserStats>) => void;
  incrementStreak: () => void;
  resetError: (key: keyof MemeState['error']) => void;
}

export const useMemeStore = create<MemeState>()(
  persist(
    (set, get) => ({
      // Initial state
      memes: [],
      templates: [],
      challenges: [],
      userMemes: [],
      userStats: {
        streak: 0,
        lastMemeDate: 0,
        totalMemes: 0,
        totalLikes: 0,
        level: 1,
        points: 0,
        badges: [],
      },
      currentTemplate: null,
      isLoading: {
        memes: false,
        templates: false,
        challenges: false,
        userMemes: false,
        creating: false,
      },
      error: {
        memes: null,
        templates: null,
        challenges: null,
        userMemes: null,
        creating: null,
      },
      
      // Fetch actions
      fetchMemes: async () => {
        const state = get();
        if (state.isLoading.memes) return;
        
        set(state => ({ 
          isLoading: { ...state.isLoading, memes: true },
          error: { ...state.error, memes: null }
        }));
        
        try {
          const memes = await fetchMemes();
          set(state => ({ 
            memes, 
            isLoading: { ...state.isLoading, memes: false } 
          }));
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, memes: error instanceof Error ? error.message : 'Failed to fetch memes' },
            isLoading: { ...state.isLoading, memes: false }
          }));
        }
      },
      
      fetchTrendingMemes: async () => {
        const state = get();
        if (state.isLoading.memes) return;
        
        set(state => ({ 
          isLoading: { ...state.isLoading, memes: true },
          error: { ...state.error, memes: null }
        }));
        
        try {
          const memes = await fetchTrendingMemes();
          set(state => ({ 
            memes, 
            isLoading: { ...state.isLoading, memes: false } 
          }));
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, memes: error instanceof Error ? error.message : 'Failed to fetch trending memes' },
            isLoading: { ...state.isLoading, memes: false }
          }));
        }
      },
      
      fetchPersonalizedMemes: async () => {
        const state = get();
        if (state.isLoading.memes) return;
        
        set(state => ({ 
          isLoading: { ...state.isLoading, memes: true },
          error: { ...state.error, memes: null }
        }));
        
        try {
          const memes = await fetchPersonalizedMemes('user1'); // Replace with actual user ID
          set(state => ({ 
            memes, 
            isLoading: { ...state.isLoading, memes: false } 
          }));
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, memes: error instanceof Error ? error.message : 'Failed to fetch personalized memes' },
            isLoading: { ...state.isLoading, memes: false }
          }));
        }
      },
      
      fetchTemplates: async () => {
        const state = get();
        if (state.isLoading.templates) return;
        
        set(state => ({ 
          isLoading: { ...state.isLoading, templates: true },
          error: { ...state.error, templates: null }
        }));
        
        try {
          const templates = await fetchTemplates();
          set(state => ({ 
            templates, 
            isLoading: { ...state.isLoading, templates: false } 
          }));
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, templates: error instanceof Error ? error.message : 'Failed to fetch templates' },
            isLoading: { ...state.isLoading, templates: false }
          }));
        }
      },
      
      fetchChallenges: async () => {
        const state = get();
        if (state.isLoading.challenges) return;
        
        set(state => ({ 
          isLoading: { ...state.isLoading, challenges: true },
          error: { ...state.error, challenges: null }
        }));
        
        try {
          const challenges = await fetchChallenges();
          set(state => ({ 
            challenges, 
            isLoading: { ...state.isLoading, challenges: false } 
          }));
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, challenges: error instanceof Error ? error.message : 'Failed to fetch challenges' },
            isLoading: { ...state.isLoading, challenges: false }
          }));
        }
      },
      
      fetchUserMemes: async (userId) => {
        const state = get();
        if (state.isLoading.userMemes) return;
        
        set(state => ({ 
          isLoading: { ...state.isLoading, userMemes: true },
          error: { ...state.error, userMemes: null }
        }));
        
        try {
          const userMemes = await fetchUserMemes(userId);
          set(state => ({ 
            userMemes, 
            isLoading: { ...state.isLoading, userMemes: false } 
          }));
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, userMemes: error instanceof Error ? error.message : 'Failed to fetch user memes' },
            isLoading: { ...state.isLoading, userMemes: false }
          }));
        }
      },
      
      // Other actions
      setCurrentTemplate: (template) => set({ currentTemplate: template }),
      
      addMeme: async (memeData) => {
        set(state => ({ 
          isLoading: { ...state.isLoading, creating: true },
          error: { ...state.error, creating: null }
        }));
        
        try {
          const newMeme = await apiCreateMeme(memeData);
          
          set(state => {
            const newMemes = [newMeme, ...state.memes];
            const newUserMemes = [newMeme, ...state.userMemes];
            const newStats = { 
              ...state.userStats,
              totalMemes: state.userStats.totalMemes + 1,
              lastMemeDate: Date.now(),
              points: state.userStats.points + 10, // Award points for creating
            };
            
            return { 
              memes: newMemes, 
              userMemes: newUserMemes,
              userStats: newStats,
              isLoading: { ...state.isLoading, creating: false }
            };
          });
          
          return newMeme;
        } catch (error) {
          set(state => ({ 
            error: { ...state.error, creating: error instanceof Error ? error.message : 'Failed to create meme' },
            isLoading: { ...state.isLoading, creating: false }
          }));
          throw error;
        }
      },
      
      likeMeme: async (memeId) => {
        try {
          // Optimistically update UI
          set(state => {
            const updatedMemes = state.memes.map(meme => 
              meme.id === memeId ? { ...meme, likes: meme.likes + 1 } : meme
            );
            
            const updatedUserMemes = state.userMemes.map(meme => 
              meme.id === memeId ? { ...meme, likes: meme.likes + 1 } : meme
            );
            
            return { memes: updatedMemes, userMemes: updatedUserMemes };
          });
          
          // Then make API call
          await apiLikeMeme(memeId);
        } catch (error) {
          // Revert optimistic update on error
          set(state => {
            const revertedMemes = state.memes.map(meme => 
              meme.id === memeId ? { ...meme, likes: Math.max(0, meme.likes - 1) } : meme
            );
            
            const revertedUserMemes = state.userMemes.map(meme => 
              meme.id === memeId ? { ...meme, likes: Math.max(0, meme.likes - 1) } : meme
            );
            
            return { memes: revertedMemes, userMemes: revertedUserMemes };
          });
          
          console.error('Error liking meme:', error);
        }
      },
      
      updateUserStats: (stats) => set(state => ({
        userStats: { ...state.userStats, ...stats }
      })),
      
      incrementStreak: () => set(state => {
        const lastDate = new Date(state.userStats.lastMemeDate);
        const today = new Date();
        const isToday = lastDate.toDateString() === today.toDateString();
        const isYesterday = 
          new Date(lastDate.setDate(lastDate.getDate() + 1)).toDateString() === today.toDateString();
        
        if (isToday) {
          return state; // Already created a meme today
        }
        
        if (isYesterday) {
          // Increment streak
          const newStreak = state.userStats.streak + 1;
          const bonusPoints = newStreak >= 7 ? 50 : 10; // Bonus for week streak
          
          return {
            userStats: {
              ...state.userStats,
              streak: newStreak,
              points: state.userStats.points + bonusPoints,
              level: Math.floor((state.userStats.points + bonusPoints) / 100) + 1,
            }
          };
        }
        
        // Reset streak
        return {
          userStats: {
            ...state.userStats,
            streak: 1, // Starting new streak
          }
        };
      }),
      
      resetError: (key) => set(state => ({
        error: { ...state.error, [key]: null }
      })),
    }),
    {
      name: 'meme-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        userMemes: state.userMemes,
        userStats: state.userStats,
      }),
    }
  )
);