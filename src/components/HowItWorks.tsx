import React from 'react';
import { Play, Sparkles, Languages, BookOpen } from 'lucide-react';
import { VideoDemoItem } from '../types';

interface HowItWorksProps {
  onSelectDemo: (demo: VideoDemoItem) => void;
}

export const DEMO_ITEMS: VideoDemoItem[] = [
  {
    id: 'traduccion',
    title: 'Traducción',
    description: 'Traduce automáticamente el contenido de tus documentos manteniendo la estructura LaTeX.',
    progressPercent: 25,
    duration: '1:45',
    videoBadge: 'Traducción Multilingüe',
    previewCode: `\\section{Original en Español}
El operador hamiltoniano $\\hat{H}$ gobierna la evolución...

\\section{Translated to English (Automated)}
The Hamiltonian operator $\\hat{H}$ governs the time evolution...`,
    detailedExplanation: [
      'Preserva intactas todas las fórmulas matemáticas y entornos de ecuaciones.',
      'Mantiene referencias cruzadas (\\ref{...}), citas (\\cite{...}) y etiquetas.',
      'Soporte completo para Español, Inglés, Francés, Alemán, Portugués y más.'
    ]
  },
  {
    id: 'parafraseo',
    title: 'Parafraseo',
    description: 'Mejora la redacción de tus textos académicos con nuestra IA especializada en LaTeX.',
    progressPercent: 50,
    duration: '2:10',
    videoBadge: 'IA Académica',
    previewCode: `\\begin{abstract}
% Texto original simplificado
We made a test on 100 samples and it worked fine.

% Versión Parafraseada Académica
A rigorous empirical evaluation was conducted across 100 benchmark samples, demonstrating statistically significant convergence...
\\end{abstract}`,
    detailedExplanation: [
      'Eleva el registro lingüístico al estándar de revistas indexadas (Q1/Q2).',
      'Elimina redundancias y mejora la claridad expositiva.',
      'Respeta el vocabulario técnico y la notación simbólica especializada.'
    ]
  },
  {
    id: 'cambiar-formato',
    title: 'Cambiar formato',
    description: 'Adapta tus citas y bibliografía a formatos como APA, IEEE o Chicago al instante.',
    progressPercent: 75,
    duration: '1:30',
    videoBadge: 'Normativas Científicas',
    previewCode: `% Formato IEEE:
\\cite{knuth1984} -> [1] D. E. Knuth, "Literate Programming"...

% Formato APA 7ma Edición:
\\cite{knuth1984} -> (Knuth, 1984)`,
    detailedExplanation: [
      'Conversión bidireccional entre APA 7th, IEEE, Chicago 17th, MLA 9th y Harvard.',
      'Reestructura encabezados de columnas (ej. IEEEtran vs artículo genérico).',
      'Generación automática y depuración de archivos BibTeX (.bib).'
    ]
  }
];

export const HowItWorks: React.FC<HowItWorksProps> = ({ onSelectDemo }) => {
  return (
    <section className="flex flex-col gap-8 items-center w-full">
      {/* Title & Subtitle */}
      <div className="w-full flex flex-col gap-3 items-center text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#e6e1e0] tracking-tight">
          Cómo funciona
        </h2>
        <p className="text-sm md:text-base text-[#cac4c3] max-w-2xl leading-relaxed">
          Descubre lo fácil que es transformar tus documentos PDF en código LaTeX profesional con nuestra herramienta inteligente.
        </p>
      </div>

      {/* 3 Columns Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {DEMO_ITEMS.map((item) => (
          <div key={item.id} className="flex flex-col gap-3 group">
            {/* Video Thumbnail Box */}
            <div
              onClick={() => onSelectDemo(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectDemo(item)}
              className="aspect-video bg-[#282828] rounded-xl border border-[#3f3f3f] relative overflow-hidden group/thumb cursor-pointer shadow-sm hover:border-[#0056b3] transition-all duration-300"
            >
              {/* Subtle background abstract preview */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-[#1e1e1e]/60 to-[#282828]/40 p-4 font-mono text-[10px] text-zinc-500 opacity-40 select-none overflow-hidden group-hover/thumb:opacity-60 transition-opacity">
                <div>{"\\documentclass[11pt]{article}"}</div>
                <div>{"\\usepackage{amsmath,cite}"}</div>
                <div>{"\\begin{equation}"}</div>
                <div className="pl-2">{"\\mathcal{L} = \\sum_{i=1}^N \\log P(x_i)"}</div>
                <div>{"\\end{equation}"}</div>
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

              {/* Play Button Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#0056b3] text-white flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover/thumb:scale-110 group-hover/thumb:bg-[#004494] group-hover/thumb:shadow-[#0056b3]/50">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </div>
              </div>

              {/* Bottom Progress Bar Indicator */}
              <div className="absolute bottom-0 left-0 right-0 p-2 flex flex-col gap-1">
                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0056b3] transition-all duration-500"
                    style={{ width: `${item.progressPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#e6e1e0] group-hover:text-[#0056b3] transition-colors">
                  {item.title}
                </h4>
                <span className="text-[11px] text-zinc-400 font-medium">{item.duration}</span>
              </div>
              <p className="text-xs text-[#cac4c3] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
