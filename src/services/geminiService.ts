import { GoogleGenerativeAI } from '@google/generative-ai';
import { EmotionType } from '../types';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const prompts: Record<EmotionType, string> = {
  frisson: `Génère une histoire courte (200-300 mots) effrayante et captivante qui donne des frissons. L'histoire doit être originale, unique et inattendue. Sois créatif et ne répète jamais la même histoire.`,

  rire: `Génère une blague, une histoire amusante ou une situation humoristique (150-250 mots) qui fait rire. Sois original et amusant. Ne répète jamais la même blague.`,

  surprise: `Génère une histoire courte (200-300 mots) avec une révélation ou un twist inattendu. L'histoire doit être surprenante et captivante. Sois créatif et surprenez le lecteur.`,

  curiosite: `Génère une énigme, une question intrigante ou un fait fascinant (150-250 mots) qui éveille la curiosité. Rends-le mystérieux et intéressant. Chaque génération doit être unique et différente.`,

  nostalgie: `Génère un souvenir touchant, une description d'un moment passé ou une réflexion nostalgique (200-300 mots). Sois poétique et sentimental. Chaque génération doit raconter une histoire différente.`,

  jour: `Génère un contenu inspirant ou une réflexion profonde (200-300 mots) adaptée à l'émotion du jour. Sois original et unique à chaque génération.`
};

export async function generateContentWithGemini(emotionType: EmotionType): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = prompts[emotionType];

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return text || 'Une erreur est survenue lors de la génération du contenu.';
  } catch (error) {
    console.error('Erreur Gemini:', error);
    return 'Impossible de générer du contenu pour le moment. Veuillez réessayer.';
  }
}
