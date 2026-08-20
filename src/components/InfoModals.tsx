import React from 'react';
import { X, Shield, FileText, Mail, BookOpen, Send, Check } from 'lucide-react';

interface InfoModalProps {
  type: 'privacidad' | 'terminos' | 'contacto' | 'blog' | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  const [contactSent, setContactSent] = React.useState(false);

  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181818] border border-[#3f3f3f] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6 bg-[#202020] border-b border-[#333]">
          <div className="flex items-center gap-2.5">
            {type === 'privacidad' && <Shield className="w-5 h-5 text-[#0056b3]" />}
            {type === 'terminos' && <FileText className="w-5 h-5 text-[#0056b3]" />}
            {type === 'contacto' && <Mail className="w-5 h-5 text-[#0056b3]" />}
            {type === 'blog' && <BookOpen className="w-5 h-5 text-[#0056b3]" />}
            <h3 className="text-lg font-bold text-white capitalize">
              {type === 'privacidad' && 'Política de Privacidad'}
              {type === 'terminos' && 'Términos y Condiciones de Uso'}
              {type === 'contacto' && 'Contacto y Soporte Académico'}
              {type === 'blog' && 'Blog & Novedades Científicas'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto text-xs md:text-sm text-[#cac4c3] leading-relaxed space-y-4">
          {type === 'privacidad' && (
            <>
              <p>
                En <strong>PDF2LaTeX</strong>, la confidencialidad de sus manuscritos, preprints y tesis es nuestra máxima prioridad.
              </p>
              <h4 className="text-white font-semibold text-sm">1. Procesamiento Efímero</h4>
              <p>
                Los documentos PDF cargados para su conversión son procesados en memoria y no se almacenan de forma permanente en servidores públicos ni se utilizan para reentrenar modelos sin autorización.
              </p>
              <h4 className="text-white font-semibold text-sm">2. Protección de Propiedad Intelectual</h4>
              <p>
                Usted retiene el 100% de los derechos de autor y de propiedad intelectual sobre el código LaTeX generado y los archivos fuente.
              </p>
            </>
          )}

          {type === 'terminos' && (
            <>
              <p>
                Al utilizar el servicio PDF2LaTeX, usted acepta los siguientes términos de servicio:
              </p>
              <h4 className="text-white font-semibold text-sm">1. Uso del Servicio</h4>
              <p>
                PDF2LaTeX proporciona herramientas de transpilación, OCR matemático y reestructuración de bibliografía asistida por inteligencia artificial.
              </p>
              <h4 className="text-white font-semibold text-sm">2. Verificación de Compilación</h4>
              <p>
                Aunque nuestras tasas de precisión superan el 99% en artículos estándar de arXiv, IEEE y Elsevier, siempre se recomienda una revisión final previa a envíos editoriales.
              </p>
            </>
          )}

          {type === 'contacto' && (
            <>
              {contactSent ? (
                <div className="p-6 bg-emerald-950/40 border border-emerald-800 text-center rounded-xl flex flex-col items-center gap-2">
                  <Check className="w-8 h-8 text-emerald-400" />
                  <h4 className="text-white font-bold">¡Mensaje Enviado con Éxito!</h4>
                  <p className="text-zinc-400">Nuestro equipo de soporte te responderá en menos de 24 horas.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <p>¿Tienes dudas técnicas, sugerencias o requieres licencias institucionales para universidades?</p>
                  <div>
                    <label className="text-zinc-300 font-semibold mb-1 block">Tu Correo Electrónico:</label>
                    <input
                      type="email"
                      required
                      placeholder="investigador@instituto.org"
                      className="w-full p-2.5 bg-[#121212] border border-[#3f3f3f] rounded-lg text-white text-xs outline-none focus:border-[#0056b3]"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-300 font-semibold mb-1 block">Mensaje o Consulta:</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Escribe tu consulta aquí..."
                      className="w-full p-2.5 bg-[#121212] border border-[#3f3f3f] rounded-lg text-white text-xs outline-none focus:border-[#0056b3]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#0056b3] hover:bg-[#004494] text-white font-semibold py-2.5 px-6 rounded-lg flex items-center justify-center gap-2 self-start transition-colors"
                  >
                    <Send className="w-4 h-4" /> Enviar Mensaje
                  </button>
                </form>
              )}
            </>
          )}

          {type === 'blog' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#202020] rounded-xl border border-[#333]">
                <span className="text-[10px] text-[#0056b3] font-bold uppercase">Artículo Técnico</span>
                <h4 className="text-sm font-bold text-white mt-1">Cómo optimizar matrices tensoriales de gran escala en LaTeX</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Guía paso a paso sobre el uso de amsmath, matrix y tensores en física cuántica.
                </p>
              </div>
              <div className="p-4 bg-[#202020] rounded-xl border border-[#333]">
                <span className="text-[10px] text-[#0056b3] font-bold uppercase">Actualización</span>
                <h4 className="text-sm font-bold text-white mt-1">Soporte completo para bibliografía APA 7ma y IEEE Transactions</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Descubre cómo nuestro conversor adapta las citas bibliográficas respetando los metadatos DOI y arXiv.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
