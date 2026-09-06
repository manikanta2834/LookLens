import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Layers, 
  History, 
  Code2, 
  Sparkles,
  Battery,
  Aperture
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PhoneContainerProps {
  children: React.ReactNode;
  activeTab: 'showcase' | 'camera' | 'history' | 'architecture' | 'code';
  onSelectTab: (tab: 'showcase' | 'camera' | 'history' | 'architecture' | 'code') => void;
  isProcessing?: boolean;
  historyCount?: number;
  showExitToast?: boolean;
}

export const PhoneContainer: React.FC<PhoneContainerProps> = ({
  children,
  activeTab,
  onSelectTab,
  isProcessing = false,
  historyCount = 0,
  showExitToast = false,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('09:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full sm:static sm:min-h-screen bg-[#050505] flex items-center justify-center p-0 sm:p-4 font-sans selection:bg-[#ff5352]/30 selection:text-[#ffb3ae] overflow-hidden">
      
      {/* Ambient Backdrop Glows for Desktop */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden hidden sm:block">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-[#24ffcd]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#ff5352]/5 rounded-full blur-[100px]" />
      </div>

      {/* Main Smartphone Shell (Strict Phone Dimensions on all devices) */}
      <div className="relative w-full sm:max-w-[430px] h-full sm:h-[840px] sm:max-h-[92vh] bg-[#0c0c0c] sm:rounded-[44px] sm:border-[6px] sm:border-[#262626] sm:shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_0_2px_rgba(255,255,255,0.08),inset_0_0_12px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden z-10">
        
        {/* Physical Button Accents on Desktop Bezel */}
        <div className="hidden sm:block absolute -left-[9px] top-28 w-[3px] h-10 bg-[#333] rounded-l-md" />
        <div className="hidden sm:block absolute -left-[9px] top-42 w-[3px] h-12 bg-[#333] rounded-l-md" />
        <div className="hidden sm:block absolute -left-[9px] top-58 w-[3px] h-12 bg-[#333] rounded-l-md" />
        <div className="hidden sm:block absolute -right-[9px] top-36 w-[3px] h-16 bg-[#333] rounded-r-md" />

        {/* PHONE TOP STATUS BAR (Shown on desktop frame only; native mobile has its own) */}
        <div className="hidden sm:flex w-full h-10 px-5 pt-1.5 shrink-0 items-center justify-between z-30 select-none bg-[#0c0c0c]/80 backdrop-blur-md">
          {/* Time */}
          <span className="text-[12px] font-semibold text-white tracking-tight">
            {currentTime}
          </span>

          {/* Dynamic Island / Camera Punch Hole */}
          <div className="relative w-24 h-5 rounded-full bg-black border border-white/10 flex items-center justify-center px-2 shadow-inner">
            {isProcessing ? (
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff5352] animate-ping" />
                <span className="text-[9px] font-mono-tech text-[#24ffcd] font-bold">NPU INT4</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#181818] border border-white/20" />
                <span className="text-[8px] font-mono-tech font-bold text-[#c8c6c5] uppercase tracking-wider">
                  LookLens
                </span>
              </div>
            )}
          </div>

          {/* Right Status Icons: Battery */}
          <div className="flex items-center gap-1 text-white">
            <span className="text-[9px] font-mono-tech text-[#c8c6c5]">100%</span>
            <Battery className="w-3.5 h-3.5 text-[#24ffcd]" />
          </div>
        </div>

        {/* SCREEN INNER VIEWPORT (Locked to 100% flex height, no page-level scrolling) */}
        <div className="flex-1 min-h-0 w-full relative flex flex-col bg-[#0c0c0c] overflow-hidden">
          {children}

          {/* Android / Mobile Back-to-Exit Toast */}
          <AnimatePresence>
            {showExitToast && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.18 }}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-2 bg-[#1c1c1c]/95 border border-[#24ffcd]/40 text-[#24ffcd] rounded-full text-xs font-mono-tech shadow-[0_12px_32px_rgba(0,0,0,0.9)] z-50 flex items-center gap-2 pointer-events-none whitespace-nowrap backdrop-blur-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#24ffcd] animate-ping" />
                <span>Press back again to exit</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PHONE BOTTOM NAVIGATION BAR */}
        <div className="w-full bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/10 px-2 sm:px-4 py-1 shrink-0 z-30 flex items-center justify-around select-none h-14 sm:h-16">
          <button
            onClick={() => onSelectTab('camera')}
            className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'camera'
                ? 'text-[#24ffcd]'
                : 'text-[#929090] hover:text-white'
            }`}
          >
            <div className={`p-1 rounded-lg ${activeTab === 'camera' ? 'bg-[#24ffcd]/15 text-[#24ffcd]' : ''}`}>
              <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono-tech font-bold">Scan AI</span>
          </button>

          <button
            onClick={() => onSelectTab('showcase')}
            className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'showcase'
                ? 'text-[#24ffcd]'
                : 'text-[#929090] hover:text-white'
            }`}
          >
            <div className={`p-1 rounded-lg ${activeTab === 'showcase' ? 'bg-[#24ffcd]/15 text-[#24ffcd]' : ''}`}>
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono-tech font-bold">Overview</span>
          </button>

          <button
            onClick={() => onSelectTab('history')}
            className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl relative transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'text-[#24ffcd]'
                : 'text-[#929090] hover:text-white'
            }`}
          >
            <div className={`p-1 rounded-lg ${activeTab === 'history' ? 'bg-[#24ffcd]/15 text-[#24ffcd]' : ''}`}>
              <History className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono-tech font-bold">Logs</span>
            {historyCount > 0 && (
              <span className="absolute top-0.5 right-2 w-3.5 h-3.5 rounded-full bg-[#ff5352] text-white text-[8px] font-bold flex items-center justify-center">
                {historyCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onSelectTab('architecture')}
            className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'architecture'
                ? 'text-[#24ffcd]'
                : 'text-[#929090] hover:text-white'
            }`}
          >
            <div className={`p-1 rounded-lg ${activeTab === 'architecture' ? 'bg-[#24ffcd]/15 text-[#24ffcd]' : ''}`}>
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono-tech font-bold">NPU Tech</span>
          </button>

          <button
            onClick={() => onSelectTab('code')}
            className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'code'
                ? 'text-[#24ffcd]'
                : 'text-[#929090] hover:text-white'
            }`}
          >
            <div className={`p-1 rounded-lg ${activeTab === 'code' ? 'bg-[#24ffcd]/15 text-[#24ffcd]' : ''}`}>
              <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#ff5352]" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono-tech font-bold">Code</span>
          </button>
        </div>

        {/* BOTTOM HOME GESTURE BAR (Shown on desktop mockup only) */}
        <div className="hidden sm:flex w-full h-3 bg-[#0a0a0a] items-center justify-center shrink-0 pb-1">
          <div className="w-28 h-1 bg-white/30 rounded-full" />
        </div>
      </div>
    </div>
  );
};
