import React from 'react';
import { Settings, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';

interface ThemeCustomizerProps {
  theme: {
    primary: string;
    sidebar: string;
    bg: string;
    text: string;
  };
  setTheme: (theme: any) => void;
}

export function ThemeCustomizer({ theme, setTheme }: ThemeCustomizerProps) {
  const updateTheme = (key: string, value: string) => {
    setTheme({ ...theme, [key]: value });
  };

  const resetTheme = () => {
    setTheme({
      primary: '#2563eb',
      sidebar: '#141414',
      bg: '#fcfcfc',
      text: '#141414',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="w-3 h-3 opacity-40" />
          <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Personalização</p>
        </div>
        <button 
          onClick={resetTheme}
          className="p-1 hover:bg-white/10 rounded transition-colors"
          title="Resetar Cores"
        >
          <RotateCcw className="w-3 h-3 opacity-40 hover:opacity-100" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-wider opacity-40 block">Primária</label>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={theme.primary}
              onChange={(e) => updateTheme('primary', e.target.value)}
              className="w-6 h-6 rounded border-0 p-0 bg-transparent cursor-pointer"
            />
            <span className="text-[10px] font-mono opacity-60 uppercase">{theme.primary}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-wider opacity-40 block">Sidebar</label>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={theme.sidebar}
              onChange={(e) => updateTheme('sidebar', e.target.value)}
              className="w-6 h-6 rounded border-0 p-0 bg-transparent cursor-pointer"
            />
            <span className="text-[10px] font-mono opacity-60 uppercase">{theme.sidebar}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-wider opacity-40 block">Fundo</label>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={theme.bg}
              onChange={(e) => updateTheme('bg', e.target.value)}
              className="w-6 h-6 rounded border-0 p-0 bg-transparent cursor-pointer"
            />
            <span className="text-[10px] font-mono opacity-60 uppercase">{theme.bg}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-wider opacity-40 block">Texto</label>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={theme.text}
              onChange={(e) => updateTheme('text', e.target.value)}
              className="w-6 h-6 rounded border-0 p-0 bg-transparent cursor-pointer"
            />
            <span className="text-[10px] font-mono opacity-60 uppercase">{theme.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
