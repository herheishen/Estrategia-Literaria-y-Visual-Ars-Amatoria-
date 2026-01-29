
import React, { useState } from 'react';
import { 
  Heart, 
  Flame, 
  Ghost, 
  User, 
  Eye, 
  Skull, 
  History, 
  Sparkles,
  Zap,
  BookOpen,
  Quote,
  MessageSquare,
  Repeat,
  Camera,
  Award,
  Fingerprint
} from 'lucide-react';
import { INITIAL_WEEK_DATA } from './constants';
import { DayData, DailyTheme } from './types';
import PromptCard from './components/PromptCard';
import { generateCustomWeek } from './services/geminiService';

const App: React.FC = () => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [weekData, setWeekData] = useState<DayData[]>(INITIAL_WEEK_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customConcept, setCustomConcept] = useState('');
  const [showGenerator, setShowGenerator] = useState(false);

  const selectedDay = weekData[selectedDayIndex];

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case DailyTheme.Amor: return <Heart className="w-6 h-6" />;
      case DailyTheme.Deseo: return <Flame className="w-6 h-6" />;
      case DailyTheme.Ausencia: return <Ghost className="w-6 h-6" />;
      case DailyTheme.Mujer: return <User className="w-6 h-6" />;
      case DailyTheme.Celos: return <Eye className="w-6 h-6" />;
      case DailyTheme.Dolor: return <Skull className="w-6 h-6" />;
      case DailyTheme.Recuerdo: return <History className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  const handleGenerateCustom = async () => {
    if (!customConcept.trim()) return;
    setIsGenerating(true);
    try {
      const newData = await generateCustomWeek(customConcept);
      setWeekData(newData);
      setSelectedDayIndex(0);
      setShowGenerator(false);
    } catch (error) {
      alert("Error al conectar con la Musa (API). Reintenta.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-[#050505]">
      <header className="pt-16 pb-12 px-6 text-center border-b border-white/5 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black">
        <div className="inline-block p-2 px-4 rounded-full border border-red-900/40 text-[11px] tracking-[0.4em] uppercase mb-6 text-red-500 font-black bg-red-950/20 animate-pulse">
          Estrategia Literaria y Visual
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white uppercase italic">
          Ars Amatoria
        </h1>
        <p className="max-w-3xl mx-auto text-zinc-400 text-xl font-light italic leading-relaxed">
          Invocación literaria para transformar tu presencia digital en un manifiesto de marca personal premium.
        </p>
      </header>

      {/* Days Navigation */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-3xl border-y border-white/10 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-5">
          <div className="flex gap-3 min-w-max overflow-x-auto no-scrollbar">
            {weekData.map((data, idx) => (
              <button
                key={`${data.day}-${idx}`}
                onClick={() => setSelectedDayIndex(idx)}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-500 flex flex-col items-center min-w-[110px] ${
                  selectedDayIndex === idx 
                  ? 'bg-red-600 text-white shadow-[0_0_25px_rgba(220,38,38,0.4)] scale-105' 
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/5 border border-transparent hover:border-white/10'
                }`}
              >
                <span className="text-[9px] uppercase tracking-[0.3em] mb-1 font-black">{data.day}</span>
                <span>{data.theme}</span>
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => setShowGenerator(!showGenerator)}
            className="ml-6 flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-black text-xs hover:bg-zinc-200 transition-all shadow-xl shadow-white/5 uppercase tracking-tighter"
          >
            <Zap size={16} fill="currentColor" />
            <span className="hidden md:inline">Nueva Invocación</span>
          </button>
        </div>
      </div>

      {showGenerator && (
        <div className="max-w-4xl mx-auto px-6 mt-10 animate-in fade-in slide-in-from-top-6 duration-700">
          <div className="glass-card p-10 rounded-[2.5rem] border-white/20 shadow-[0_0_80px_rgba(0,0,0,0.8)] bg-gradient-to-br from-zinc-900/60 to-black">
            <h2 className="text-3xl font-black mb-3 text-white flex items-center gap-3">
              <Sparkles className="text-red-600" /> El Concepto Maestro
            </h2>
            <p className="text-zinc-400 mb-8 text-lg font-light leading-snug">
              Define el alma de tu campaña. Generaremos prompts literarios, visuales y marca personal de alto impacto.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <input 
                type="text" 
                value={customConcept}
                onChange={(e) => setCustomConcept(e.target.value)}
                placeholder="Ej: El coraje de los visionarios..."
                className="flex-1 bg-black/60 border-2 border-white/10 rounded-2xl px-6 py-4 text-white text-lg focus:outline-none focus:border-red-600 transition-all placeholder:text-zinc-800"
              />
              <button 
                onClick={handleGenerateCustom}
                disabled={isGenerating || !customConcept}
                className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 font-black py-4 px-10 rounded-2xl transition-all uppercase tracking-widest text-sm"
              >
                {isGenerating ? 'Invocando...' : 'Generar'}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 mt-16">
        <div className="flex items-center gap-6 mb-16">
          <div className="bg-red-600 p-5 rounded-[1.5rem] text-white shadow-2xl shadow-red-900/20">
            {getThemeIcon(selectedDay.theme)}
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.5em] text-red-500 font-black mb-1">Musa del Día</div>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic">{selectedDay.theme}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {/* 6. Card: Foto Personal - IDENTIDAD + EXPRESIÓN + ESTÉTICA SIMBÓLICA */}
          <div className="lg:col-span-3">
             <div className="bg-gradient-to-b from-amber-900/30 to-transparent border-2 border-amber-900/30 rounded-[3rem] p-1 shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden">
                <div className="bg-[#080808] rounded-[2.9rem] p-8 md:p-14 relative">
                   <div className="absolute top-0 right-0 p-12 text-amber-500/5 select-none pointer-events-none">
                      <Fingerprint size={350} />
                   </div>
                   
                   <div className="relative z-10">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                        <div className="flex items-center gap-5">
                          <div className="p-4 bg-amber-600 rounded-3xl text-black shadow-lg shadow-amber-900/20">
                            <Camera size={32} />
                          </div>
                          <div>
                            <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter italic leading-none">6. Foto Personal Maestro</h3>
                            <p className="text-amber-500/80 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Identidad Real + Expresión + Estética Simbólica</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 px-5 py-2.5 bg-amber-900/20 border border-amber-900/30 rounded-full text-amber-500 text-[10px] font-black uppercase tracking-widest">
                          <Award size={14} /> Manifiesto de Marca
                        </div>
                      </div>

                      <div className="grid lg:grid-cols-5 gap-12">
                        <div className="lg:col-span-2 space-y-10">
                          <div>
                            <p className="text-[11px] font-black text-zinc-600 uppercase tracking-[0.5em] mb-4">El Alma (Frase Épica)</p>
                            <div className="text-3xl md:text-4xl font-serif italic text-white leading-tight border-l-4 border-amber-600 pl-8 py-2">
                              "{selectedDay.prompts.photoTransformPhrase}"
                            </div>
                            <p className="text-zinc-500 text-sm mt-8 italic font-light leading-relaxed">
                              Una declaración de poder en 12 palabras. Diseñada para inspirar respeto y propósito profundo.
                            </p>
                          </div>
                          
                          <div className="p-8 bg-zinc-900/40 rounded-[2rem] border border-white/5 shadow-inner">
                            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                              <Sparkles size={14} className="text-amber-500" /> Preservación Biométrica
                            </h4>
                            <p className="text-zinc-400 text-xs leading-relaxed italic font-light">
                              Este prompt asegura que tu rostro sea el protagonista real, mientras que tu vestuario, actitud y entorno se elevan al nivel de un sabio o visionario universal.
                            </p>
                          </div>
                        </div>

                        <div className="lg:col-span-3">
                          <PromptCard 
                            title="Prompt Maestro de Transformación" 
                            icon={<Zap size={20} />}
                            description="Conserva tu identidad facial exacta mientras transformas expresión, cabello, vestuario y fondo"
                            textContent={`FRANSE PARA LA IMAGEN:\n"${selectedDay.prompts.photoTransformPhrase}"\n\nPROMPT TÉCNICO:\n${selectedDay.prompts.photoTransformPrompt}`}
                            imageContent={selectedDay.prompts.photoTransformPrompt}
                          />
                        </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <PromptCard 
            title="1. Texto Corto" 
            icon={<BookOpen size={24} />}
            description="Reels / Instagram (Intensidad en 3 párrafos)"
            textContent={selectedDay.prompts.shortText}
            imageContent={selectedDay.prompts.shortTextImage}
          />
          <PromptCard 
            title="2. Texto Largo" 
            icon={<MessageSquare size={24} />}
            description="Microensayo / Confesión (Facebook & Blog)"
            textContent={selectedDay.prompts.longText}
            imageContent={selectedDay.prompts.longTextImage}
          />
          <PromptCard 
            title="3. Frases Afiladas" 
            icon={<Quote size={24} />}
            description="Stories / Carruseles (Frases de impacto)"
            textContent={selectedDay.prompts.sharpPhrases}
            imageContent={selectedDay.prompts.sharpPhrasesImage}
          />
          <PromptCard 
            title="4. Copy con CTA" 
            icon={<Sparkles size={24} />}
            description="Reflexión + Llamada a la Identificación"
            textContent={selectedDay.prompts.copyWithCta}
            imageContent={selectedDay.prompts.copyWithCtaImage}
          />
          <div className="lg:col-span-2">
            <PromptCard 
              title="5. Variación de Tono" 
              icon={<Repeat size={24} />}
              description="Triple Musa: Melancólico, Pasional y Existencial"
              textContent={selectedDay.prompts.toneVariation}
              imageContent={selectedDay.prompts.toneVariationImages}
            />
          </div>
        </div>
      </main>

      <footer className="mt-32 pt-24 border-t border-white/5 bg-black pb-24 text-center px-6">
        <div className="mb-12 flex justify-center gap-6">
           {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-1 rounded-full bg-red-600/20" />)}
        </div>
        <p className="text-zinc-600 text-xl italic max-w-2xl mx-auto font-serif leading-relaxed opacity-70">
          "Hay que ser siempre un poeta, aun en prosa." <br/> — Charles Baudelaire
        </p>
        <div className="mt-16 text-[10px] text-zinc-800 uppercase tracking-[0.8em] font-black">
          Ars Amatoria &copy; {new Date().getFullYear()} — La Vanguardia de la Identidad Digital
        </div>
      </footer>
    </div>
  );
};

export default App;
