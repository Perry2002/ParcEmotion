import EmotionCard from '../components/EmotionCard';
import { emotionConfigs } from '../utils/emotionConfig';
import { EmotionType } from '../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const emotions: EmotionType[] = ['frisson', 'rire', 'surprise', 'curiosite', 'nostalgie'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fadeIn">
          <h1
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: '0.5px' }}
          >
            Parc d'Émotions
          </h1>
          <p
            className="text-xl md:text-2xl text-gray-600"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Bienvenue dans le Parc d'Émotions, un espace virtuel unique où chaque clic vous fait vivre une expérience émotionnelle authentique.
          </p>
          <div className="mt-8 inline-block animate-bounce">
            <button
              onClick={() => onNavigate('jour')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              ✨ Découvrir l'émotion du jour
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {emotions.map((emotion, index) => (
            <div
              key={emotion}
              className="animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <EmotionCard
                config={emotionConfigs[emotion]}
                onClick={() => onNavigate(emotion)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
