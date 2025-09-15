export interface MemeTemplate {
  id: string;
  name: string;
  imageUrl: string;
  textFields: number;
  category: string;
  popularity: number;
  isPremium: boolean;
}

export interface Meme {
  id: string;
  templateId: string;
  imageUrl: string;
  texts: string[];
  createdAt: number;
  userId: string;
  username: string;
  likes: number;
  comments: number;
  shares: number;
  isChallenge?: boolean;
  challengeId?: string;
}

export interface MemeChallenge {
  id: string;
  title: string;
  description: string;
  templateId?: string;
  startDate: number;
  endDate: number;
  participants: number;
  prize?: string;
}

export interface UserStats {
  streak: number;
  lastMemeDate: number;
  totalMemes: number;
  totalLikes: number;
  level: number;
  points: number;
  badges: string[];
}