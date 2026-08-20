import React from 'react';
import { FileText, User } from 'lucide-react';

interface HeaderProps {
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onResetToHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenLogin,
  onOpenRegister,
  onResetToHome,
}) => {
  return (
    <header className="bg-[#121212] shadow-sm sticky top-0 z-50 border-b border-[#333333]">
      <div className="flex justify-between items-center h-16 px-4 md:px-8 max-w-[1200px] mx-auto">
        {/* Logo */}
        <button
          onClick={onResetToHome}
          className="text-2xl md:text-3xl font-black text-[#e6e1e0] flex items-center gap-2 hover:opacity-90 transition-opacity focus:outline-none"
        >
          <FileText className="w-8 h-8 text-[#0056b3] fill-[#0056b3]/20" />
          <span>PDF2LaTeX</span>
        </button>

        {/* Auth CTA buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenLogin}
            className="hidden md:inline-flex text-sm font-bold uppercase tracking-tight text-[#e6e1e0] hover:text-[#0056b3] transition-colors py-2 px-3 rounded hover:bg-white/5"
          >
            Acceder
          </button>
          
          <button
            onClick={onOpenRegister}
            className="bg-[#0056b3] text-white text-base font-semibold px-6 py-2 rounded scale-95 duration-150 transition-all hover:bg-[#004494] hover:scale-100 shadow-md shadow-[#0056b3]/20 flex items-center gap-2"
          >
            <User className="w-4 h-4 md:hidden" />
            <span>Registro</span>
          </button>
        </div>
      </div>
    </header>
  );
};
