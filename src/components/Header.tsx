import React from 'react';
import { Aperture, Smartphone, Code2, Layers, Play, CheckCircle2, WifiOff } from 'lucide-react';

interface HeaderProps {
  activeTab: 'showcase' | 'camera' | 'history' | 'architecture' | 'code';
  onSelectTab: (tab: 'showcase' | 'camera' | 'history' | 'architecture' | 'code') => void;
  onLaunchApp: () => void;
  onOpenDemo: () => void;
  isOfflineMode: boolean;
  setIsOfflineMode: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onLaunchApp,
  onOpenDemo,
  isOfflineMode,
  setIsOfflineMode,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/[0.08] px-4 md:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo matching the uploaded design */}
        <div 
          onClick={() => onSelectTab('showcase')}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#131313] border border-[#24ffcd]/40 group-hover:border-[#24ffcd] transition-all shadow-[0_0_12px_rgba(36,255,205,0.3)]">
            <Aperture className="w-4.5 h-4.5 text-[#24ffcd] animate-spin-slow group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 rounded-full bg-[#24ffcd]/10 animate-ping opacity-30" />
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tight text-[#e5e2e1] group-hover:text-white transition-colors">
            Look<span className="text-[#24ffcd]">Lens</span>
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono-tech font-bold uppercase tracking-wider text-[#24ffcd] bg-[#24ffcd]/10 border border-[#24ffcd]/30 rounded-full">
            NPU v1.0
          </span>
        </div>

        {/* Navigation Links matching the design image */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <button
            onClick={() => onSelectTab('showcase')}
            className={`transition-colors relative py-1 ${
              activeTab === 'showcase' 
                ? 'text-[#e5e2e1] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#24ffcd]' 
                : 'text-[#e5e2e1]/70 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => onSelectTab('architecture')}
            className={`transition-colors relative py-1 ${
              activeTab === 'architecture' 
                ? 'text-[#e5e2e1] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#24ffcd]' 
                : 'text-[#e5e2e1]/70 hover:text-white'
            }`}
          >
            Technology
          </button>
          <button
            onClick={() => onSelectTab('camera')}
            className={`transition-colors relative py-1 ${
              activeTab === 'camera' 
                ? 'text-[#e5e2e1] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#24ffcd]' 
                : 'text-[#e5e2e1]/70 hover:text-white'
            }`}
          >
            Vision AI
          </button>
          <button
            onClick={() => onSelectTab('history')}
            className={`transition-colors relative py-1 ${
              activeTab === 'history' 
                ? 'text-[#e5e2e1] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#24ffcd]' 
                : 'text-[#e5e2e1]/70 hover:text-white'
            }`}
          >
            SQLite Logs
          </button>
          <button
            onClick={() => onSelectTab('code')}
            className={`flex items-center gap-1.5 transition-colors relative py-1 ${
              activeTab === 'code' 
                ? 'text-[#e5e2e1] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#24ffcd]' 
                : 'text-[#e5e2e1]/70 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-[#ff5352]" />
            <span>Flutter Code</span>
          </button>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Offline Toggle Pill */}
          <button
            onClick={() => setIsOfflineMode(!isOfflineMode)}
            title="Toggle zero-network offline mode"
            className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-all ${
              isOfflineMode
                ? 'bg-[#ff5352]/10 border-[#ff5352]/50 text-[#ffb3ae]'
                : 'bg-[#24ffcd]/10 border-[#24ffcd]/40 text-[#24ffcd]'
            }`}
          >
            <WifiOff className="w-3 h-3" />
            <span>{isOfflineMode ? 'AIRPLANE MODE' : 'ONLINE MOCK'}</span>
          </button>

          {/* 30s Demo Button */}
          <button
            onClick={onOpenDemo}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-[#e5e2e1] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all hover:border-[#24ffcd]/40"
          >
            <Play className="w-3.5 h-3.5 text-[#ff5352] fill-[#ff5352]" />
            <span>Demo Tour</span>
          </button>

          {/* Launch App Button - Vivid Orange/Red */}
          <button
            onClick={onLaunchApp}
            className="relative group px-5 py-2 rounded-full font-bold text-sm text-white bg-[#ff5352] hover:bg-[#ff3b3a] active:scale-95 transition-all shadow-[0_0_20px_rgba(255,83,82,0.45)] hover:shadow-[0_0_30px_rgba(255,83,82,0.65)]"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" />
              <span>Launch App</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
