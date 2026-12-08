export type PetSpeciesId =
  | 'puppy'
  | 'hamster'
  | 'glassesCat'
  | 'whiteCat'
  | 'budgie'
  | 'turtle'
  | 'duck'
  | 'chicken';

export type PetAnimationState =
  | 'idle'
  | 'happy'
  | 'hungry'
  | 'eating'
  | 'playing'
  | 'sleepy';

export type NavTab =
  | 'home'
  | 'ai-scan'
  | 'missions'
  | 'shop'
  | 'collection'
  | 'settings';

export type AccessoryId =
  | 'none'
  | 'pink-bow'
  | 'round-glasses'
  | 'blue-scarf'
  | 'flower-crown'
  | 'princess-crown'
  | 'student-cap';

export type FurnitureId =
  | 'paw-bed'
  | 'teddy-bear'
  | 'cat-condo'
  | 'heart-lamp'
  | 'fairy-lights'
  | 'sakura-plant';

export interface PetSpecies {
  id: PetSpeciesId;
  defaultName: string;
  thaiSpecies: string;
  englishSpecies: string;
  tagline: string;
  cardBg: string;
  cardAccent: string;
  unlockCost: number;
  voiceSound: string;
  idleQuotes: string[];
  hungryQuotes: string[];
  happyQuotes: string[];
  eatingQuotes: string[];
}

export interface ShopItem {
  id: string;
  name: string;
  englishName: string;
  category: 'food' | 'accessory' | 'furniture' | 'toy';
  price: number;
  description: string;
  emoji: string;
  happinessBoost?: number;
  energyBoost?: number;
  accessoryId?: AccessoryId;
  furnitureId?: FurnitureId;
}

export interface GoodDeedMission {
  id: string;
  title: string;
  description: string;
  category: 'daily' | 'weekly' | 'special';
  pointsReward: number;
  foodReward: number;
  emoji: string;
  aiKeywords: string[];
  targetCount: number;
  requiresPhoto: boolean;
}

export interface BoundingBox {
  label: string;
  confidence: number;
  x: number; // percentage 0-100
  y: number;
  w: number;
  h: number;
  color: string;
}

export interface AIAnalysisResult {
  approved: boolean;
  confidence: number;
  detectedDeed: string;
  detectedObjects: string[];
  boundingBoxes: BoundingBox[];
  aiFeedback: string;
  pointsAwarded: number;
  foodAwarded: number;
  modelUsed: string;
  processingTimeMs: number;
  analysisSteps: {
    step: string;
    detail: string;
    status: 'pass' | 'warn' | 'fail';
  }[];
}

export interface GoodDeedRecord {
  id: string;
  missionId?: string;
  missionTitle: string;
  caption: string;
  imageDataUrl: string;
  timestamp: string;
  approved: boolean;
  confidence: number;
  pointsEarned: number;
  foodEarned: number;
  aiFeedback: string;
  detectedObjects: string[];
}

export interface AISettings {
  mode: 'demo' | 'gemini';
  geminiApiKey: string;
  soundEnabled: boolean;
  studentName: string;
  schoolName: string;
}

export interface SampleDeedPhoto {
  id: string;
  missionId: string;
  title: string;
  caption: string;
  isPositive: boolean;
  sceneType: 'litter' | 'plants' | 'books' | 'lights' | 'negative-game';
  badgeText: string;
}
