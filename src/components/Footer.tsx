import React from 'react';
import { FileText } from 'lucide-react';

interface FooterProps {
  onOpenInfo: (type: 'privacidad' | 'terminos' | 'contacto' | 'blog') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfo }) => {
  return (
    <footer className="bg-[#1c1c1c] w-full py-8 mt-20 border-t border-[#383838]">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-8 max-w-[1200px] mx-auto gap-4">
        {/* Brand Copyright */}
        <div className="text-sm font-bold text-[#e6e1e0] flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#0056b3]" />
          <span>© PDF2LaTeX 2024 - Tu editor de PDF a LaTeX</span>
        </div>

        {/* Footer Nav Links */}
        <nav className="flex flex-wrap gap-5 items-center justify-center">
          <button
            onClick={() => onOpenInfo('privacidad')}
            className="text-xs md:text-sm text-[#cac4c3] hover:text-[#0056b3] hover:underline decoration-[#0056b3] opacity-80 hover:opacity-100 transition-opacity"
          >
            Privacidad
          </button>
          <button
            onClick={() => onOpenInfo('terminos')}
            className="text-xs md:text-sm text-[#cac4c3] hover:text-[#0056b3] hover:underline decoration-[#0056b3] opacity-80 hover:opacity-100 transition-opacity"
          >
            Términos y Condiciones
          </button>
          <button
            onClick={() => onOpenInfo('contacto')}
            className="text-xs md:text-sm text-[#cac4c3] hover:text-[#0056b3] hover:underline decoration-[#0056b3] opacity-80 hover:opacity-100 transition-opacity"
          >
            Contacto
          </button>
          <button
            onClick={() => onOpenInfo('blog')}
            className="text-xs md:text-sm text-[#cac4c3] hover:text-[#0056b3] hover:underline decoration-[#0056b3] opacity-80 hover:opacity-100 transition-opacity"
          >
            Blog
          </button>
        </nav>
      </div>
    </footer>
  );
};
