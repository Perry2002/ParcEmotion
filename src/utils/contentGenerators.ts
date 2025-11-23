import { EmotionType } from '../types';
import { generateContentWithGemini } from '../services/geminiService';

const frissonContent = [
  "Dans le silence de la nuit, vous entendez des pas dans le couloir... mais vous vivez seul.",
  "Le miroir vous renvoie votre reflet. Mais pendant une fraction de seconde, il a cligné des yeux.",
  "Vous recevez un message : 'Je suis juste derrière toi'. Vous êtes seul dans la pièce... n'est-ce pas ?",
  "En rangeant le grenier, vous trouvez une vieille photo de famille. Vous y êtes... mais cette photo date de 1920.",
  "Votre téléphone sonne à 3h du matin. C'est votre propre numéro qui appelle.",
  "Dans vos vieux jouets d'enfance, vous trouvez un journal intime... écrit de votre main. Vous ne l'avez jamais tenu."
];

const rireContent = [
  "Pourquoi les plongeurs plongent-ils toujours en arrière et jamais en avant ? Parce que sinon ils tombent dans le bateau ! 😂",
  "J'ai demandé à mon chien ce qu'il y a de l'autre côté du miroir. Il m'a regardé bizarrement. Mais depuis, je le vois qui vérifie chaque matin.",
  "Mon ordinateur a un virus. Je lui ai dit 'Courage !'. Maintenant il a aussi la grippe. 🤧",
  "J'ai essayé d'attraper du brouillard hier. J'ai raté de peu ! 🌫️",
  "Les mathématiciens ne bronzent jamais. Ils utilisent la crème solaire facteur 'x'. ➗",
  "Mon GPS m'a dit 'Tournez à droite'. Je lui ai répondu 'Non, c'est toi qui tournes à droite'. Depuis, on ne se parle plus. 🗺️"
];

const surpriseContent = [
  "🎊 SURPRISE ! Saviez-vous que vous clignez des yeux environ 15-20 fois par minute ? Vous venez de le faire consciemment maintenant !",
  "✨ INCROYABLE ! Dans une pièce de 23 personnes, il y a 50% de chances que deux partagent le même anniversaire !",
  "🌟 WOW ! Les pieuvres ont trois cœurs et du sang bleu. Elles sont techniquement des aliens marins !",
  "💫 EXTRAORDINAIRE ! Le miel ne périme jamais. On a trouvé du miel dans les tombes égyptiennes vieux de 3000 ans... toujours comestible !",
  "🎯 STUPÉFIANT ! Il y a plus d'étoiles dans l'univers que de grains de sable sur toutes les plages de la Terre !",
  "🔮 FASCINANT ! Votre corps produit assez de chaleur en 30 minutes pour faire bouillir 4 litres d'eau !"
];

const curiositeContent = [
  "Énigme : Je parle sans bouche et j'entends sans oreilles. Je n'ai pas de corps, mais je prends vie avec le vent. Qui suis-je ? (Réponse : L'écho)",
  "Illusion : Fixez le point noir pendant 30 secondes, puis regardez un mur blanc. Que voyez-vous ?",
  "Paradoxe : Si Pinocchio dit 'Mon nez va s'allonger maintenant', que se passe-t-il ?",
  "Mystère : Une pièce sans porte ni fenêtre contient une ampoule. Comment savoir si elle est allumée ?",
  "Devinette : Plus on m'utilise, plus je deviens grande. Quand on m'oublie, je disparais. Qui suis-je ? (La mémoire)",
  "Réflexion : Si vous voyagez à la vitesse de la lumière, pourriez-vous vous voir dans un miroir ?"
];

const nostalgieContent = [
  "Vous souvenez-vous du bruit d'une cassette VHS qu'on rembobine ? Ce son qui annonçait qu'on allait revoir son film préféré... 📼",
  "L'odeur des cahiers neufs en septembre. Cette promesse de renouveau, d'amitiés et d'aventures à venir... 📚",
  "Le goût de la première glace de l'été. Celle qui dégoulinait sur vos doigts pendant que vous couriez pieds nus... 🍦",
  "Les soirées d'été où l'on restait dehors jusqu'à ce que les lampadaires s'allument. C'était le signal du retour... 🌆",
  "Le son de la pluie sur le toit pendant que vous étiez au chaud sous les couvertures, un livre entre les mains... ☔",
  "Ces moments magiques où toute la famille était réunie autour de la table, et où le temps semblait suspendu... 🕰️"
];

const jourContent = [
  { hour: 'morning', content: "Le calme du matin vous enveloppe. Prenez une grande inspiration... Aujourd'hui sera une belle journée. 🌅", emotion: "Sérénité" },
  { hour: 'afternoon', content: "L'énergie de midi ! Le soleil est au zénith et vos possibilités sont infinies. Foncez ! ☀️", emotion: "Énergie" },
  { hour: 'evening', content: "La douceur du soir arrive. C'est le moment de réfléchir aux beaux moments de la journée... 🌇", emotion: "Gratitude" },
  { hour: 'night', content: "La nuit éveille votre créativité. Les étoiles vous inspirent de grands rêves... ✨", emotion: "Inspiration" }
];

export const generateContent = async (type: EmotionType): Promise<string> => {
  try {
    return await generateContentWithGemini(type);
  } catch (error) {
    console.error('Erreur génération contenu:', error);
    return getDefaultContent(type);
  }
};

const getDefaultContent = (type: EmotionType): string => {
  switch (type) {
    case 'frisson':
      return frissonContent[Math.floor(Math.random() * frissonContent.length)];
    case 'rire':
      return rireContent[Math.floor(Math.random() * rireContent.length)];
    case 'surprise':
      return surpriseContent[Math.floor(Math.random() * surpriseContent.length)];
    case 'curiosite':
      return curiositeContent[Math.floor(Math.random() * curiositeContent.length)];
    case 'nostalgie':
      return nostalgieContent[Math.floor(Math.random() * nostalgieContent.length)];
    case 'jour': {
      const hour = new Date().getHours();
      let timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';

      if (hour >= 5 && hour < 12) timeOfDay = 'morning';
      else if (hour >= 12 && hour < 17) timeOfDay = 'afternoon';
      else if (hour >= 17 && hour < 21) timeOfDay = 'evening';
      else timeOfDay = 'night';

      const dayContent = jourContent.find(c => c.hour === timeOfDay) || jourContent[0];
      return `${dayContent.emotion.toUpperCase()} - ${dayContent.content}`;
    }
    default:
      return "Une émotion mystérieuse...";
  }
};

export const getDayEmotionGradient = (): string => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return 'linear-gradient(135deg, #DBEAFE 0%, #93C5FD 100%)';
  } else if (hour >= 12 && hour < 17) {
    return 'linear-gradient(135deg, #FDE68A 0%, #FBBF24 100%)';
  } else if (hour >= 17 && hour < 21) {
    return 'linear-gradient(135deg, #FECACA 0%, #F87171 100%)';
  } else {
    return 'linear-gradient(135deg, #6B7280 0%, #374151 100%)';
  }
};
