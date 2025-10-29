import { Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Fait avec</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>pour éveiller vos émotions</span>
          </div>

          <div className="flex gap-6 text-sm">
            <button
              onClick={() => onNavigate('about')}
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              À propos
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => onNavigate('privacy')}
              className="text-gray-600 hover:text-purple-600 transition-colors"
            >
              Confidentialité
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          © 2025 Parc d'Émotions. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
