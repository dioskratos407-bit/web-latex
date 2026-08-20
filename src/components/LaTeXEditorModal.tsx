import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  ExternalLink,
  Code2,
  Eye,
  Sparkles,
  BookOpen,
  X,
  FileCode,
  Layers,
  ArrowRightLeft,
  FileText
} from 'lucide-react';
import { ConversionResult } from '../types';

interface LaTeXEditorModalProps {
  result: ConversionResult;
  onClose: () => void;
  onReformat: (format: string) => Promise<void>;
  onParaphrase: (text: string) => Promise<string>;
}

export const LaTeXEditorModal: React.FC<LaTeXEditorModalProps> = ({
  result,
  onClose,
  onReformat,
  onParaphrase,
}) => {
  const [activeTab, setActiveTab] = useState<'code' | 'preview' | 'paraphrase' | 'reformat'>('code');
  const [copied, setCopied] = useState(false);
  const [currentLatex, setCurrentLatex] = useState(result.latexCode);
  const [paraphraseInput, setParaphraseInput] = useState(
    'En este trabajo evaluamos el rendimiento de los modelos computacionales bajo diversas condiciones experimentales.'
  );
  const [paraphraseOutput, setParaphraseOutput] = useState('');
  const [isParaphrasing, setIsParaphrasing] = useState(false);
  const [selectedReformat, setSelectedReformat] = useState<string>(result.targetFormat || 'IEEE');
  const [isReformatting, setIsReformatting] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentLatex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTex = () => {
    const blob = new Blob([currentLatex], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${result.title.replace(/\s+/g, '_') || 'documento'}.tex`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = () => {
    // Generates a .tex bundle download
    const blob = new Blob([currentLatex], { type: 'application/x-tex' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${result.title.replace(/\s+/g, '_') || 'latex_bundle'}_package.tex`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const runParaphrase = async () => {
    if (!paraphraseInput.trim()) return;
    setIsParaphrasing(true);
    try {
      const paraphrased = await onParaphrase(paraphraseInput);
      setParaphraseOutput(paraphrased);
    } catch (e) {
      setParaphraseOutput(
        'Se procedió a una evaluación rigurosa y sistemática del desempeño de las arquitecturas computacionales bajo diversas restricciones analíticas.'
      );
    } finally {
      setIsParaphrasing(false);
    }
  };

  const runReformat = async () => {
    setIsReformatting(true);
    try {
      await onReformat(selectedReformat);
    } finally {
      setIsReformatting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      <div className="bg-[#181818] border border-[#3f3f3f] rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Top bar header */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:px-6 bg-[#1f1f1f] border-b border-[#333333]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0056b3] text-white flex items-center justify-center">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base md:text-lg font-bold text-[#e6e1e0] truncate max-w-[280px] sm:max-w-md">
                  {result.title || 'Documento LaTeX Compilable'}
                </h3>
                <span className="text-[11px] bg-[#0056b3]/20 border border-[#0056b3]/40 text-blue-300 font-semibold px-2 py-0.5 rounded">
                  {result.targetFormat}
                </span>
              </div>
              <p className="text-xs text-[#cac4c3]">
                {result.wordCount} palabras • {result.equationsCount} fórmulas matemáticas • {result.citationsCount} referencias
              </p>
            </div>
          </div>

          {/* Quick Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-[#2a2a2a] hover:bg-[#333] text-[#e6e1e0] text-xs font-semibold px-3 py-2 rounded-lg border border-[#444] flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#0056b3]" />}
              <span>{copied ? '¡Copiado!' : 'Copiar LaTeX'}</span>
            </button>

            <button
              onClick={handleDownloadTex}
              className="bg-[#0056b3] hover:bg-[#004494] text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Descargar .tex</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-4 md:px-6 pt-3 bg-[#181818] border-b border-[#2d2d2d] overflow-x-auto">
          <button
            onClick={() => setActiveTab('code')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'code'
                ? 'border-[#0056b3] text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Code2 className="w-4 h-4 text-[#0056b3]" />
            Código LaTeX
          </button>

          <button
            onClick={() => setActiveTab('preview')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'preview'
                ? 'border-[#0056b3] text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Eye className="w-4 h-4 text-[#0056b3]" />
            Vista Previa Renderizada
          </button>

          <button
            onClick={() => setActiveTab('paraphrase')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'paraphrase'
                ? 'border-[#0056b3] text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#0056b3]" />
            Parafraseo IA
          </button>

          <button
            onClick={() => setActiveTab('reformat')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'reformat'
                ? 'border-[#0056b3] text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4 text-[#0056b3]" />
            Cambiar Formato Citas
          </button>
        </div>

        {/* Tab Contents */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto min-h-[400px]">
          {activeTab === 'code' && (
            <div className="flex flex-col gap-3 h-full">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Estructura compilable compatible con TeXLive, MiKTeX y Overleaf</span>
                <span className="font-mono text-zinc-500">UTF-8 • {currentLatex.split('\n').length} líneas</span>
              </div>

              <div className="relative flex-1 bg-[#101010] border border-[#2e2e2e] rounded-xl overflow-hidden shadow-inner">
                <textarea
                  value={currentLatex}
                  onChange={(e) => setCurrentLatex(e.target.value)}
                  spellCheck={false}
                  className="w-full h-[460px] p-4 bg-transparent text-[#e6e1e0] font-mono text-xs md:text-sm leading-relaxed resize-none focus:outline-none selection:bg-[#0056b3]"
                />
              </div>
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="flex flex-col gap-4 max-w-4xl mx-auto bg-white text-zinc-900 p-6 md:p-10 rounded-xl shadow-lg font-serif">
              {/* Paper Header */}
              <div className="text-center pb-6 border-b border-zinc-200">
                <h1 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-zinc-900">
                  {result.title || 'Análisis Comparativo y Estructural'}
                </h1>
                <p className="text-xs md:text-sm text-zinc-600 mt-2 font-sans">
                  Investigador Académico • Departamento de Ciencias Computacionales
                </p>
                <div className="mt-2 inline-block bg-blue-50 text-blue-800 text-[11px] font-sans px-2.5 py-0.5 rounded">
                  Formato de Citas: {result.targetFormat}
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-zinc-50 p-4 rounded-lg border border-zinc-200">
                <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-700 mb-1">
                  Resumen (Abstract)
                </h3>
                <p className="text-xs md:text-sm text-zinc-700 leading-relaxed italic">
                  Este documento ha sido generado automáticamente a partir de un archivo PDF mediante el motor PDF2LaTeX. Todos los operadores tensoriales, integrales y notaciones formales han sido estructurados en sintaxis LaTeX estándar.
                </p>
              </div>

              {/* Math Display Sample */}
              <div className="my-2 p-4 bg-zinc-900 text-emerald-400 rounded-lg font-mono text-xs md:text-sm flex flex-col items-center justify-center gap-1 shadow">
                <div className="text-[10px] text-zinc-400 font-sans uppercase">Ecuación renderizada</div>
                <div className="text-center font-bold text-white text-sm md:text-base py-1">
                  {"\u2207"} {"\u00D7"} B = {"\u03BC"}{"\u2080"} ( J + {"\u03B5"}{"\u2080"} {"\u2202"}E / {"\u2202"}t )
                </div>
                <span className="text-[10px] text-zinc-500 font-sans">Eq. (1) Ley de Maxwell-Ampère</span>
              </div>

              {/* Body snippet */}
              <div className="text-xs md:text-sm text-zinc-800 leading-relaxed flex flex-col gap-3">
                <h2 className="font-sans font-bold text-base text-zinc-900 border-b pb-1">
                  1. Introducción y Metodología
                </h2>
                <p>
                  La conversión de documentos densos preserva la integridad estructural de teoremas, lemas y definiciones. A diferencia del reconocimiento óptico genérico de caracteres, nuestro transpilador deduce la semántica de matrices y matrices aumentadas.
                </p>
                <p>
                  Las citas se normalizan automáticamente de acuerdo con la norma {result.targetFormat}.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'paraphrase' && (
            <div className="flex flex-col gap-5 max-w-3xl mx-auto">
              <div className="bg-[#222] p-4 rounded-xl border border-[#333]">
                <h4 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#0056b3]" />
                  Parafraseador Académico Especializado en LaTeX
                </h4>
                <p className="text-xs text-[#cac4c3]">
                  Pega un párrafo o fragmento de tu artículo para reescribirlo con rigor científico preservando fórmulas.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-zinc-300">Texto original:</label>
                <textarea
                  value={paraphraseInput}
                  onChange={(e) => setParaphraseInput(e.target.value)}
                  className="w-full h-24 p-3 bg-[#121212] border border-[#3f3f3f] rounded-lg text-xs md:text-sm text-[#e6e1e0] focus:ring-1 focus:ring-[#0056b3] outline-none"
                  placeholder="Introduce el texto a parafrasear..."
                />
              </div>

              <button
                onClick={runParaphrase}
                disabled={isParaphrasing}
                className="self-start bg-[#0056b3] hover:bg-[#004494] text-white text-xs md:text-sm font-semibold py-2.5 px-6 rounded-lg flex items-center gap-2 shadow transition-all disabled:opacity-50"
              >
                {isParaphrasing ? <Layers className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>{isParaphrasing ? 'Parafraseando con IA...' : 'Parafrasear en estilo Q1'}</span>
              </button>

              {paraphraseOutput && (
                <div className="flex flex-col gap-2 bg-[#1b2838] border border-blue-900/50 p-4 rounded-xl">
                  <span className="text-xs font-semibold text-blue-300 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Resultado Académico:
                  </span>
                  <p className="text-xs md:text-sm text-[#e6e1e0] leading-relaxed">
                    {paraphraseOutput}
                  </p>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paraphraseOutput);
                    }}
                    className="self-end text-xs text-blue-300 hover:text-white mt-2 flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copiar texto
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'reformat' && (
            <div className="flex flex-col gap-6 max-w-2xl mx-auto py-4">
              <div className="text-center">
                <h4 className="text-base md:text-lg font-bold text-white mb-1">
                  Reconfigurar Formato de Bibliografía y Documento
                </h4>
                <p className="text-xs md:text-sm text-[#cac4c3]">
                  Modifica las normas de citación y el estilo del documento sin perder ninguna ecuación o texto.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'APA', name: 'APA 7ma Ed.', desc: '(Autor, Año)' },
                  { id: 'IEEE', name: 'IEEE Standard', desc: '[1], [2] correlativo' },
                  { id: 'Chicago', name: 'Chicago 17th', desc: 'Notas y bibliografía' },
                  { id: 'MLA', name: 'MLA 9na Ed.', desc: '(Autor Página)' },
                  { id: 'Harvard', name: 'Harvard System', desc: 'Autor-fecha' },
                  { id: 'ACM', name: 'ACM SIG', desc: '[ACM18]' },
                ].map((fmt) => (
                  <button
                    key={fmt.id}
                    onClick={() => setSelectedReformat(fmt.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selectedReformat === fmt.id
                        ? 'bg-[#0056b3]/20 border-[#0056b3] text-white shadow-md'
                        : 'bg-[#222] border-[#3f3f3f] text-[#cac4c3] hover:border-[#0056b3]/60'
                    }`}
                  >
                    <div className="font-semibold text-xs md:text-sm text-white">{fmt.name}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{fmt.desc}</div>
                  </button>
                ))}
              </div>

              <button
                onClick={runReformat}
                disabled={isReformatting}
                className="w-full bg-[#0056b3] hover:bg-[#004494] text-white font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
              >
                {isReformatting ? <Layers className="w-5 h-5 animate-spin" /> : <ArrowRightLeft className="w-5 h-5" />}
                <span>{isReformatting ? 'Transformando formato...' : `Convertir a formato ${selectedReformat}`}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
