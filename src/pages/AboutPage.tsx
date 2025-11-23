export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 animate-fadeIn">
          <h1 className="text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            À propos du Parc d'Émotions
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Bienvenue dans le <strong>Parc d'Émotions</strong>, un espace virtuel unique où chaque clic vous fait vivre une expérience émotionnelle authentique.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Notre Mission
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              Dans un monde où tout va vite, nous croyons au pouvoir des émotions pour nous reconnecter à nous-mêmes. Notre mission est de créer des moments de frisson, de rire, de surprise, de curiosité et de nostalgie qui enrichissent votre quotidien.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Comment ça marche ?
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
              <li>Choisissez l'émotion que vous souhaitez explorer</li>
              <li>Cliquez pour générer du contenu unique et adapté</li>
              <li>Savegardez vos moments préférés dans vos favoris</li>
              <li>Partagez vos émotions avec vos proches</li>
              <li>Découvrez chaque jour une nouvelle émotion surprise</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Une expérience illimitée
            </h2>
            <p className="text-gray-700 leading-relaxed" style={{ fontFamily: "'Lato', sans-serif" }}>
              Chaque génération est unique. Revenez autant de fois que vous le souhaitez pour découvrir de nouveaux contenus et explorer toute la palette de vos émotions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
