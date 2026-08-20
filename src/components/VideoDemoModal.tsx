import React, { useState, useEffect } from 'react';
import { Play, Pause, X, RotateCcw, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { VideoDemoItem } from '../types';

interface VideoDemoModalProps {
  demo: VideoDemoItem;
  onClose: () => void;
}

export const VideoDemoModal: React.FC<VideoDemoModalProps> = ({ demo, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % demo.detailedExplanation.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, demo.detailedExplanation.length]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181818] border border-[#3f3f3f] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6 bg-[#202020] border-b border-[#333333]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0056b3] animate-ping" />
            <h3 className="text-base md:text-lg font-bold text-white">
              Demostración interactiva: {demo.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Canvas Simulation */}
        <div className="relative aspect-video bg-[#0d0d0d] flex flex-col justify-between p-6 border-b border-[#2d2d2d] overflow-hidden">
          {/* Animated code terminal simulation */}
          <div className="font-mono text-xs md:text-sm text-zinc-300 leading-relaxed overflow-x-auto p-4 bg-[#141414] rounded-xl border border-white/10 shadow-inner">
            <div className="text-zinc-500 mb-2">// Simulación en tiempo real de {demo.title}</div>
            <pre className="text-emerald-400 font-mono whitespace-pre-wrap">{demo.previewCode}</pre>
          </div>

          {/* Floating animated step badge */}
          <div className="mt-4 bg-[#1a2332] border border-[#0056b3]/50 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs md:text-sm text-blue-200">
              <Sparkles className="w-4 h-4 text-[#0056b3]" />
              <span>{demo.detailedExplanation[currentStep]}</span>
            </div>
            <span className="text-[11px] text-zinc-400 font-mono">
              Paso {currentStep + 1} de {demo.detailedExplanation.length}
            </span>
          </div>

          {/* Video Player Controls Bar */}
          <div className="mt-4 flex items-center justify-between pt-2 border-t border-white/10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-9 h-9 rounded-full bg-[#0056b3] text-white flex items-center justify-center hover:bg-[#004494] transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
              </button>
              <button
                onClick={() => setCurrentStep(0)}
                className="p-2 text-zinc-400 hover:text-white transition-colors"
                title="Reiniciar"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <span className="text-xs text-zinc-400">{demo.duration}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                {demo.detailedExplanation.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentStep ? 'w-6 bg-[#0056b3]' : 'w-2 bg-zinc-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights List */}
        <div className="p-6 bg-[#161616] flex flex-col gap-3">
          <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-bold">
            Capacidades clave:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {demo.detailedExplanation.map((point, index) => (
              <div
                key={index}
                className="bg-[#202020] p-3 rounded-lg border border-[#333] text-xs text-[#cac4c3] flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0056b3] flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
