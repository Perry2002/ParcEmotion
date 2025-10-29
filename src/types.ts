export type EmotionType = 'frisson' | 'rire' | 'surprise' | 'curiosite' | 'nostalgie' | 'jour';

export interface EmotionContent {
  id: string;
  type: EmotionType;
  content: string;
  timestamp: number;
  isFavorite?: boolean;
}

export interface EmotionConfig {
  name: string;
  icon: string;
  gradient: string;
  buttonText: string;
  description: string;
}
