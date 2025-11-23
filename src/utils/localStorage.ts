import { EmotionContent } from '../types';

const FAVORITES_KEY = 'parc-emotions-favorites';

export const getFavorites = (): EmotionContent[] => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const addFavorite = (content: EmotionContent): void => {
  const favorites = getFavorites();
  const updated = [...favorites, { ...content, isFavorite: true }];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
};

export const removeFavorite = (id: string): void => {
  const favorites = getFavorites();
  const updated = favorites.filter(f => f.id !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
};

export const isFavorite = (id: string): boolean => {
  const favorites = getFavorites();
  return favorites.some(f => f.id === id);
};
