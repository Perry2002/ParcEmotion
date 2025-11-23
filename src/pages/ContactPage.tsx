import { Mail, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 animate-fadeIn">
          <h1 className="text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Contactez-nous
          </h1>

          <p className="text-gray-700 leading-relaxed mb-8" style={{ fontFamily: "'Lato', sans-serif" }}>
            Vous avez une question, une suggestion ou simplement envie de partager votre expérience ? Nous serions ravis d'avoir de vos nouvelles !
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-2xl">
              <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-700">contact@parc-emotions.fr</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-purple-50 rounded-2xl">
              <MessageCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Réseaux sociaux</h3>
                <p className="text-gray-700">Partagez vos émotions avec le hashtag <strong>#ParcDEmotions</strong></p>
              </div>
            </div>
          </div>

          <div className="mt-10 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl">
            <h3 className="font-semibold text-gray-900 mb-3">Vous êtes créateur de contenu ?</h3>
            <p className="text-gray-700" style={{ fontFamily: "'Lato', sans-serif" }}>
              Nous sommes toujours à la recherche de nouvelles idées pour enrichir le Parc d'Émotions. N'hésitez pas à nous proposer vos contenus !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
