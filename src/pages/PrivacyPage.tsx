export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 animate-fadeIn">
          <h1 className="text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Politique de confidentialité
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Collecte des données
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Le Parc d'Émotions respecte votre vie privée. Nous ne collectons aucune donnée personnelle identifiable. Toutes les informations sont stockées localement sur votre appareil.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Stockage local
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Vos contenus favoris sont enregistrés uniquement dans le stockage local de votre navigateur (localStorage). Ces données ne sont jamais envoyées à nos serveurs et restent sous votre contrôle.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Cookies
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Ce site n'utilise pas de cookies de suivi ou de publicité. Nous respectons votre navigation sans intrusion.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Partage sur les réseaux sociaux
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Lorsque vous partagez du contenu sur les réseaux sociaux, vous êtes redirigé vers les plateformes concernées. Leurs propres politiques de confidentialité s'appliquent alors.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Vos droits
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Vous pouvez à tout moment supprimer vos données locales en effaçant le cache de votre navigateur. Aucune donnée n'est conservée de notre côté.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Contact
            </h2>
            <p className="text-gray-700 leading-relaxed" style={{ fontFamily: "'Lato', sans-serif" }}>
              Pour toute question concernant la confidentialité, contactez-nous à : <strong>contact@parc-emotions.fr</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
