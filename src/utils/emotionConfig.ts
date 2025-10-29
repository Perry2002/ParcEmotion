import { EmotionConfig, EmotionType } from '../types';

export const emotionConfigs: Record<EmotionType, EmotionConfig> = {
  frisson: {
    name: 'Frisson',
    icon: '😱',
    gradient: 'linear-gradient(135deg, #6B7280 0%, #374151 100%)',
    buttonText: 'Faites-moi frissonner !',
    description: 'Une histoire qui glace le sang...'
  },
  rire: {
    name: 'Rire',
    icon: '😂',
    gradient: 'linear-gradient(135deg, #FDE68A 0%, #F59E0B 100%)',
    buttonText: 'Faites-moi rire !',
    description: 'Un éclat de joie à chaque clic...'
  },
  surprise: {
    name: 'Surprise',
    icon: '🎉',
    gradient: 'linear-gradient(135deg, #F472B6 0%, #EC4899 100%)',
    buttonText: 'Surprenez-moi !',
    description: "L'imprévisible vous attend..."
  },
  curiosite: {
    name: 'Curiosité',
    icon: '🔍',
    gradient: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
    buttonText: 'Intriguez-moi !',
    description: 'Une énigme qui éveille les sens...'
  },
  nostalgie: {
    name: 'Nostalgie',
    icon: '🌅',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    buttonText: 'Rappelez-moi !',
    description: 'Un voyage dans vos souvenirs...'
  },
  jour: {
    name: 'Émotion du jour',
    icon: '✨',
    gradient: 'linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%)',
    buttonText: 'Découvrir',
    description: 'Une émotion qui change chaque jour...'
  }
};
