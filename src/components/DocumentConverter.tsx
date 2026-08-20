import React, { useRef } from 'react';
import { Plus, ArrowRight, Rocket, FileText, CheckCircle2, X, Sparkles, RefreshCw } from 'lucide-react';
import { ConversionOptions, UploadedFile } from '../types';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';

interface DocumentConverterProps {
  options: ConversionOptions;
  onOptionsChange: (options: ConversionOptions) => void;
  uploadedFile: UploadedFile | null;
  onFileUpload: (file: UploadedFile) => void;
  onClearFile: () => void;
  onStartConversion: () => void;
  isConverting: boolean;
  conversionProgressText?: string;
}

export const DocumentConverter: React.FC<DocumentConverterProps> = ({
  options,
  onOptionsChange,
  uploadedFile,
  onFileUpload,
  onClearFile,
  onStartConversion,
  isConverting,
  conversionProgressText,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result ? (reader.result as string).split(',')[1] : '';
      onFileUpload({
        name: file.name,
        size: file.size,
        type: file.type || 'application/pdf',
        base64: base64String,
        textContent: file.name.endsWith('.tex') || file.name.endsWith('.txt') ? (reader.result as string) : undefined,
      });
    };

    if (file.name.endsWith('.txt') || file.name.endsWith('.tex')) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const selectSample = (sampleId: string) => {
    const sample = SAMPLE_DOCUMENTS.find((s) => s.id === sampleId);
    if (!sample) return;
    onFileUpload({
      name: sample.name,
      size: 1420000,
      type: 'application/pdf',
      textContent: sample.snippet,
      isSample: true,
    });
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch w-full">
      {/* Left Column: Sube tu documento */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl md:text-3xl font-semibold text-[#e6e1e0] tracking-tight">
            Sube tu documento
          </h3>
          {uploadedFile && (
            <span className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Archivo listo
            </span>
          )}
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.tex,.txt,.docx,.doc"
          onChange={handleFileInput}
          className="hidden"
          id="pdf-upload-input"
        />

        {/* Main Upload Dropzone */}
        {!uploadedFile ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            className="w-full aspect-video md:aspect-[4/3] border-2 border-dashed border-[#4c4544] rounded-xl flex flex-col items-center justify-center gap-4 bg-[rgba(30,30,30,0.6)] backdrop-blur-[10px] hover:border-[#0056b3] hover:bg-[#0056b3]/5 transition-all duration-300 cursor-pointer group shadow-sm focus:outline-none focus:border-[#0056b3]"
          >
            <div className="w-20 h-20 rounded-full bg-[#0056b3]/10 flex items-center justify-center group-hover:bg-[#0056b3] transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.2)] group-hover:scale-105">
              <Plus className="w-10 h-10 text-[#0056b3] group-hover:text-white transition-colors duration-300" />
            </div>

            <div className="text-center px-4">
              <p className="text-lg md:text-xl font-semibold text-[#e6e1e0]">
                Arrastra y suelta tu PDF aquí
              </p>
              <p className="text-sm md:text-base text-[#cac4c3] mt-2">
                o haz clic para explorar archivos
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                Admite PDF científicos, fórmulas matemáticas, tablas e imágenes
              </p>
            </div>
          </div>
        ) : (
          <div className="w-full aspect-video md:aspect-[4/3] border border-[#0056b3]/50 rounded-xl flex flex-col justify-between p-6 bg-[rgba(30,30,30,0.85)] backdrop-blur-[10px] shadow-lg relative overflow-hidden">
            {/* Header info */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-[#0056b3]/20 border border-[#0056b3]/40 flex items-center justify-center text-[#0056b3]">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white truncate max-w-[200px] sm:max-w-[280px]">
                    {uploadedFile.name}
                  </h4>
                  <p className="text-xs text-[#cac4c3]">
                    {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • {uploadedFile.type || 'Documento PDF'}
                  </p>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClearFile();
                }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-900/40 text-zinc-400 hover:text-rose-300 transition-colors"
                title="Eliminar archivo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Document preview summary */}
            <div className="bg-black/50 border border-white/10 rounded-lg p-3.5 my-auto">
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                <span>Detección de contenido</span>
                <span className="text-[#0056b3] font-medium">100% Compatible</span>
              </div>
              <p className="text-xs text-[#cac4c3] line-clamp-3 font-mono">
                {uploadedFile.textContent ||
                  'Documento analizado con éxito. Detectadas secciones abstract, ecuaciones matemáticas, matrices y referencias bibliográficas.'}
              </p>
            </div>

            {/* Footer change button */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-xs text-[#0056b3] hover:text-blue-400 font-semibold flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Cambiar por otro archivo
              </button>
              <span className="text-[11px] text-zinc-500">Formato listo para compilación</span>
            </div>
          </div>
        )}

        {/* Quick Sample Document Selector for Instant Demo */}
        <div className="flex flex-col gap-2 mt-1">
          <div className="flex items-center gap-1.5 text-xs text-[#cac4c3]">
            <Sparkles className="w-3.5 h-3.5 text-[#0056b3]" />
            <span>O prueba con un paper académico de ejemplo:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_DOCUMENTS.map((sample) => (
              <button
                key={sample.id}
                onClick={() => selectSample(sample.id)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-200 text-left flex items-center gap-1.5 ${
                  uploadedFile?.name === sample.name
                    ? 'bg-[#0056b3]/20 border-[#0056b3] text-white font-medium shadow-sm shadow-[#0056b3]/30'
                    : 'bg-[#232323] border-[#3f3f3f] text-[#cac4c3] hover:text-white hover:border-[#0056b3]/60'
                }`}
              >
                <FileText className="w-3 h-3 text-[#0056b3]" />
                <span className="truncate max-w-[180px]">{sample.name.replace('.pdf', '')}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Opciones */}
      <div className="flex flex-col gap-4 glass-panel p-6 md:p-8 rounded-xl h-full justify-between">
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold text-[#e6e1e0] mb-5 tracking-tight">
            Opciones
          </h3>

          <div className="flex flex-col gap-6">
            {/* Option 1: Translate */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.translate}
                    onChange={(e) =>
                      onOptionsChange({ ...options, translate: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#43302e] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-500 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0056b3]"></div>
                </label>
                <span className="text-lg md:text-xl font-semibold text-[#e6e1e0]">
                  Traducir
                </span>
              </div>

              {/* Language Selection Selectors */}
              <div
                className={`flex items-center gap-2 pl-14 mt-1 transition-opacity duration-200 ${
                  options.translate ? 'opacity-100' : 'opacity-40 pointer-events-none'
                }`}
              >
                <select
                  value={options.sourceLang}
                  onChange={(e) =>
                    onOptionsChange({ ...options, sourceLang: e.target.value })
                  }
                  className="bg-black border border-[#4c4544] text-[#e6e1e0] text-sm rounded px-3 py-2 focus:ring-1 focus:ring-[#0056b3] focus:border-[#0056b3] w-24 outline-none cursor-pointer"
                >
                  <option value="ESP">ESP</option>
                  <option value="ENG">ENG</option>
                  <option value="FRA">FRA</option>
                  <option value="DEU">DEU</option>
                  <option value="ITA">ITA</option>
                  <option value="POR">POR</option>
                </select>

                <ArrowRight className="w-4 h-4 text-[#cac4c3] flex-shrink-0" />

                <select
                  value={options.targetLang}
                  onChange={(e) =>
                    onOptionsChange({ ...options, targetLang: e.target.value })
                  }
                  className="bg-black border border-[#4c4544] text-[#e6e1e0] text-sm rounded px-3 py-2 focus:ring-1 focus:ring-[#0056b3] focus:border-[#0056b3] w-24 outline-none cursor-pointer"
                >
                  <option value="ENG">ENG</option>
                  <option value="ESP">ESP</option>
                  <option value="FRA">FRA</option>
                  <option value="DEU">DEU</option>
                  <option value="ITA">ITA</option>
                  <option value="POR">POR</option>
                </select>
              </div>
            </div>

            {/* Option 2: Format Convert */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.convertFormat}
                    onChange={(e) =>
                      onOptionsChange({ ...options, convertFormat: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#43302e] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-500 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0056b3]"></div>
                </label>
                <span className="text-lg md:text-xl font-semibold text-[#e6e1e0]">
                  Convertir formato
                </span>
              </div>

              {/* Format Dropdown Selection */}
              <div
                className={`pl-14 mt-1 transition-opacity duration-200 ${
                  options.convertFormat ? 'opacity-100' : 'opacity-40 pointer-events-none'
                }`}
              >
                <select
                  value={options.citationFormat}
                  onChange={(e) =>
                    onOptionsChange({
                      ...options,
                      citationFormat: e.target.value as any,
                    })
                  }
                  className="bg-black border border-[#4c4544] text-[#e6e1e0] text-sm rounded px-3 py-2 focus:ring-1 focus:ring-[#0056b3] focus:border-[#0056b3] w-full max-w-[200px] outline-none cursor-pointer"
                >
                  <option value="APA">APA 7th Ed.</option>
                  <option value="IEEE">IEEE Transactions</option>
                  <option value="Chicago">Chicago 17th</option>
                  <option value="MLA">MLA 9th Ed.</option>
                  <option value="Harvard">Harvard Reference</option>
                  <option value="ACM">ACM SIG Format</option>
                </select>
              </div>
            </div>

            {/* Option 3: Image Extraction */}
            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.extractImages}
                  onChange={(e) =>
                    onOptionsChange({ ...options, extractImages: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#43302e] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-500 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0056b3]"></div>
              </label>
              <span className="text-lg md:text-xl font-semibold text-[#e6e1e0]">
                Extraer Imágenes
              </span>
            </div>
          </div>
        </div>

        {/* CTA Launch Conversion Button */}
        <div className="mt-8 pt-4">
          <button
            onClick={onStartConversion}
            disabled={isConverting}
            className={`w-full bg-[#0056b3] text-white text-lg md:text-xl font-semibold py-4 md:py-5 px-8 md:px-10 rounded-lg shadow-[0_8px_16px_rgba(0,86,179,0.3)] hover:bg-[#004494] hover:shadow-[0_4px_8px_rgba(0,86,179,0.4)] transition-all duration-200 flex items-center justify-center gap-3 transform active:translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed ${
              isConverting ? 'animate-pulse' : ''
            }`}
          >
            {isConverting ? (
              <>
                <RefreshCw className="w-6 h-6 animate-spin" />
                <span>{conversionProgressText || 'PROCESANDO DOCUMENTO...'}</span>
              </>
            ) : (
              <>
                <span>INICIAR CONVERSIÓN</span>
                <Rocket className="w-6 h-6 fill-white" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
