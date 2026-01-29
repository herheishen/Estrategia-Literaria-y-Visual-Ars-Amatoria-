
export interface PromptSet {
  shortText: string;
  shortTextImage: string;
  longText: string;
  longTextImage: string;
  sharpPhrases: string;
  sharpPhrasesImage: string;
  copyWithCta: string;
  copyWithCtaImage: string;
  toneVariation: string;
  toneVariationImages: string;
  // Nueva sección: Transformación de Foto Personal
  photoTransformPhrase: string; // La frase épica sugerida
  photoTransformPrompt: string; // El prompt técnico para la IA de imagen
}

export interface DayData {
  day: string;
  theme: string;
  prompts: PromptSet;
}

export type WeekData = DayData[];

export enum DailyTheme {
  Amor = 'Amor',
  Deseo = 'Deseo',
  Ausencia = 'Ausencia',
  Mujer = 'Mujer',
  Celos = 'Celos',
  Dolor = 'Dolor',
  Recuerdo = 'Recuerdo'
}
