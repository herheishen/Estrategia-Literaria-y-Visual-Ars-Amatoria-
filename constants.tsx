
import { WeekData, DailyTheme } from './types';

export const INITIAL_WEEK_DATA: WeekData = [
  {
    day: "Lunes",
    theme: DailyTheme.Amor,
    prompts: {
      shortText: "Texto sobre amor obsesivo estilo Vargas Vila. 3 párrafos de prosa incendiaria...",
      shortTextImage: "Cinematic shot, hands turning to dark marble, deep red roses, chiaroscuro, no text.",
      longText: "Microensayo sobre amor trágico estilo Baudelaire. La dualidad placer/destrucción...",
      longTextImage: "Ornate cracked mirror heart reflection, stormy sky background, noir palette.",
      sharpPhrases: "7 frases afiladas estilo Neruda oscuro. Golpes secos al alma...",
      sharpPhrasesImage: "Minimalist silver dagger on velvet, high contrast, dramatic shadows.",
      copyWithCta: "Copy emocional sobre entrega total estilo Anaïs Nin. CTA: 'Guárdalo'...",
      copyWithCtaImage: "Extreme close-up of eye reflecting tiny flame, golden tear detail.",
      toneVariation: "Amor eterno en variaciones: Melancólico, Pasional, Existencial...",
      toneVariationImages: "1. Foggy silhouette, 2. Burning paper, 3. Empty dark chairs.",
      photoTransformPhrase: "Lo que el fuego no consume, lo forja en destino inquebrantable.",
      photoTransformPrompt: "IDENTITY PRESERVATION: Maintain exact original facial structure, eye shape, and proportions. FACIAL MODIFICATION: Change user's expression to a look of calm determination and intense focus. STYLE: Slightly disheveled but elegant hair. TRANSFORM ENVIRONMENT: Surroundings changed to a high-end noir office filled with floating embers. ATTIRE: Dark silk charcoal coat with subtle texture. ATMOSPHERE: Cinematic editorial portrait, sharp lighting on features. TEXT OVERLAY: 'Lo que el fuego no consume, lo forja en destino inquebrantable' in classic thin serif typography at the bottom center. 4:5 aspect ratio."
    }
  },
  {
    day: "Martes",
    theme: DailyTheme.Deseo,
    prompts: {
      shortText: "Narrativa erótica estilo D’Annunzio. Tensión física elevada y poética...",
      shortTextImage: "Low light photography, silhouette of neck and shoulder, dark sepia tones.",
      longText: "Confesión sobre lo prohibido estilo Anaïs Nin. El misterio de la atracción...",
      longTextImage: "Surreal image: hand reaching through velvet towards a dim ember.",
      sharpPhrases: "6 sentencias provocadoras sobre la piel. Estilo poetas malditos...",
      sharpPhrasesImage: "Close-up of unraveled black silk ribbons, dramatic side lighting.",
      copyWithCta: "Texto sobre el deseo sin nombre. CTA: 'Escribe una palabra'...",
      copyWithCtaImage: "Blurred cinematic shot in a dark pool of water, mysterious mood.",
      toneVariation: "Deseo en tonos: Melancólico, Pasional, Existencial...",
      toneVariationImages: "1. Dried roses, 2. Tangled black sheets, 3. Lonely lighthouse beam.",
      photoTransformPhrase: "Tu mirada es el mapa de un reino que aún no he conquistado.",
      photoTransformPrompt: "IDENTITY PRESERVATION: Retain user's authentic facial features and identity. FACIAL EXPRESSION: Modify to a subtle, mysterious smirk and introspective gaze. HAIR STYLE: Refined and neatly styled. TRANSFORM ENVIRONMENT: Sophisticated night library background with warm candlelight glow. ATTIRE: Luxurious dark velvet blazer. LIGHTING: Moody rim lighting, high contrast. TEXT OVERLAY: 'Tu mirada es el mapa de un reino que aún no he conquistado' in elegant modern serif, high legibility. 9:16 aspect ratio."
    }
  }
];
