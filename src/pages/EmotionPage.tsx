import { useState } from 'react';
import { RefreshCw, Heart, Share2 } from 'lucide-react';
import { EmotionType, EmotionContent } from '../types';
import { emotionConfigs } from '../utils/emotionConfig';
import { generateContent, getDayEmotionGradient } from '../utils/contentGenerators';
import { addFavorite, removeFavorite } from '../utils/localStorage';
import AnimatedBackground from '../components/AnimatedBackground';

interface EmotionPageProps {
  type: EmotionType;
}

export default function EmotionPage({ type }: EmotionPageProps) {
  const config = emotionConfigs[type];
  const [content, setContent] = useState<string>('');
  const [currentId, setCurrentId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const gradient = type === 'jour' ? getDayEmotionGradient() : config.gradient;

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const newContent = await generateContent(type);
      const id = `${type}-${Date.now()}`;
      setContent(newContent);
      setCurrentId(id);
      setIsFav(false);
    } catch (error) {
      console.error('Erreur génération:', error);
      setContent('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFavorite = () => {
    if (!currentId) return;

    if (isFav) {
      removeFavorite(currentId);
      setIsFav(false);
    } else {
      const emotionContent: EmotionContent = {
        id: currentId,
        type,
        content,
        timestamp: Date.now()
      };
      addFavorite(emotionContent);
      setIsFav(true);
    }
  };

  const handleShare = (platform: string) => {
    const text = encodeURIComponent(`${config.name} - ${content}\n\nDécouvert sur Parc d'Émotions`);
    let url = '';

    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${text}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${text}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?quote=${text}`;
        break;
    }

    if (url) {
      window.open(url, '_blank');
      setShowShareMenu(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: gradient }}
    >
      <AnimatedBackground type={type} />

      {/* Interactive hint */}
      <div className="absolute top-24 right-6 text-white/60 text-xs pointer-events-none font-light">
        {type === 'surprise' && '✨ Click to create waves'}
        {type === 'frisson' && '👻 Move your mouse'}
        {type === 'rire' && '🎨 Colorful chaos'}
        {type === 'curiosite' && '🔄 Geometric dance'}
        {type === 'nostalgie' && '✨ Floating memories'}
        {type === 'jour' && '🌟 Light particles'}
      </div>

      <div className="max-w-3xl w-full relative z-10">
        <div className="text-center mb-8 animate-fadeIn">
          <div className="text-8xl mb-4">{config.icon}</div>
          <h1 className="text-5xl font-bold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {config.name}
          </h1>
          <p className="text-white/90 text-lg" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            {config.description}
          </p>
        </div>

        {content && (
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-6 shadow-2xl animate-fadeIn">
            <p
              className="text-lg text-gray-800 leading-relaxed"
              style={{ fontFamily: "'Lato', sans-serif", lineHeight: '1.7' }}
            >
              {content}
            </p>
          </div>
        )}

        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="group relative px-12 py-5 bg-white text-gray-800 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Génération...
                </>
              ) : (
                config.buttonText
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>

          {content && (
            <div className="flex gap-3 animate-fadeIn">
              <button
                onClick={handleGenerate}
                className="px-6 py-3 bg-white/90 backdrop-blur-sm text-gray-800 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Encore
              </button>

              <button
                onClick={handleFavorite}
                className={`px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${
                  isFav
                    ? 'bg-red-500 text-white'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                {isFav ? 'Favori' : 'Favoris'}
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="px-6 py-3 bg-white/90 backdrop-blur-sm text-gray-800 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Partager
                </button>

                {showShareMenu && (
                  <div className="absolute bottom-full mb-2 right-0 bg-white rounded-xl shadow-2xl p-2 animate-fadeIn">
                    <button
                      onClick={() => handleShare('whatsapp')}
                      className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      WhatsApp
                    </button>
                    <button
                      onClick={() => handleShare('twitter')}
                      className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Twitter/X
                    </button>
                    <button
                      onClick={() => handleShare('facebook')}
                      className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Facebook
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
