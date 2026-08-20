import React, { useState } from 'react';
import { X, Lock, Mail, User, Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  initialMode: 'login' | 'register';
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ initialMode, onClose }) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181818] border border-[#3f3f3f] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6 bg-[#202020] border-b border-[#333]">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white">
              {mode === 'login' ? 'Iniciar Sesión en PDF2LaTeX' : 'Crear Cuenta en PDF2LaTeX'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-[#2d2d2d] bg-[#141414]">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-3 text-xs md:text-sm font-semibold transition-colors ${
              mode === 'login'
                ? 'text-[#0056b3] border-b-2 border-[#0056b3] bg-[#1a1a1a]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            ACCEDER
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-3 text-xs md:text-sm font-semibold transition-colors ${
              mode === 'register'
                ? 'text-[#0056b3] border-b-2 border-[#0056b3] bg-[#1a1a1a]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            REGISTRO
          </button>
        </div>

        {submitted ? (
          <div className="p-8 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white">
              {mode === 'login' ? '¡Bienvenido de nuevo!' : '¡Cuenta registrada con éxito!'}
            </h4>
            <p className="text-xs text-[#cac4c3]">
              Accediendo al entorno de compilación de LaTeX...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
            {mode === 'register' && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-300">Nombre completo</label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dra. Elena Ramos"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#101010] border border-[#3f3f3f] rounded-lg text-sm text-white focus:border-[#0056b3] outline-none"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-300">Correo institucional o personal</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="investigador@universidad.edu"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#101010] border border-[#3f3f3f] rounded-lg text-sm text-white focus:border-[#0056b3] outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-300">Contraseña</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#101010] border border-[#3f3f3f] rounded-lg text-sm text-white focus:border-[#0056b3] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full bg-[#0056b3] hover:bg-[#004494] text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <span>{mode === 'login' ? 'Entrar a PDF2LaTeX' : 'Completar Registro'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Academic badge info */}
            <div className="mt-2 p-2.5 bg-[#202020] rounded-lg border border-white/5 flex items-center gap-2 text-[11px] text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-[#0056b3] flex-shrink-0" />
              <span>Privacidad garantizada según GDPR para preprints científicos.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
