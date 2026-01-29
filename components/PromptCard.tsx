
import React, { useState } from 'react';
import { Copy, Check, Info, Image as ImageIcon, Book } from 'lucide-react';

interface PromptCardProps {
  title: string;
  textContent: string;
  imageContent: string;
  icon: React.ReactNode;
  description: string;
}

const PromptCard: React.FC<PromptCardProps> = ({ title, textContent, imageContent, icon, description }) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);

  const handleCopy = (content: string, type: 'text' | 'image') => {
    navigator.clipboard.writeText(content);
    if (type === 'text') {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } else {
      setCopiedImage(true);
      setTimeout(() => setCopiedImage(false), 2000);
    }
  };

  return (
    <div className="glass-card p-6 rounded-2xl transition-all duration-500 hover:border-red-600/40 group relative overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="text-red-600 p-2 bg-red-950/20 rounded-lg">
            {icon}
          </div>
          <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-red-200 transition-colors">
            {title}
          </h3>
        </div>
      </div>
      
      <p className="text-[11px] text-zinc-500 mb-6 italic flex items-center gap-2 uppercase tracking-widest border-b border-white/5 pb-2">
        <Info size={12} /> {description}
      </p>

      {/* Literary Prompt Section */}
      <div className="mb-6 flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-red-500/80 uppercase flex items-center gap-1">
            <Book size={12} /> Musa Literaria
          </span>
          <button 
            onClick={() => handleCopy(textContent, 'text')}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white flex items-center gap-1 text-[10px]"
          >
            {copiedText ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            {copiedText ? 'Copiado' : 'Copiar'}
          </button>
        </div>
        <div className="bg-black/40 p-4 rounded-xl border border-white/5 font-serif text-sm text-zinc-200 leading-relaxed max-h-40 overflow-y-auto whitespace-pre-wrap">
          {textContent}
        </div>
      </div>

      {/* Visual Prompt Section */}
      <div className="mt-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-blue-500/80 uppercase flex items-center gap-1">
            <ImageIcon size={12} /> Musa Visual
          </span>
          <button 
            onClick={() => handleCopy(imageContent, 'image')}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white flex items-center gap-1 text-[10px]"
          >
            {copiedImage ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            {copiedImage ? 'Copiado' : 'Copiar'}
          </button>
        </div>
        <div className="bg-zinc-900/50 p-4 rounded-xl border border-blue-900/10 font-mono text-[12px] text-zinc-400 italic leading-snug">
          {imageContent}
        </div>
      </div>
    </div>
  );
};

export default PromptCard;
