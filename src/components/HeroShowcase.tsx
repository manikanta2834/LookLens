import React from 'react';
import { 
  WifiOff, 
  Cpu, 
  Plane, 
  Code2, 
  Play, 
  Layers, 
  Aperture, 
  Zap, 
  Camera, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Database
} from 'lucide-react';
import { motion } from 'motion/react';

interface HeroShowcaseProps {
  onLaunchCamera: () => void;
  onOpenArchitecture: () => void;
  onOpenDemo: () => void;
  onOpenFlutterCode: () => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  onLaunchCamera,
  onOpenArchitecture,
  onOpenDemo,
  onOpenFlutterCode,
}) => {
  return (
    <div className="w-full h-full flex-1 min-h-0 overflow-y-auto bg-[#0c0c0c] p-3 sm:p-4 space-y-3 sm:space-y-4 select-none pb-6">
      
      {/* Hero Banner Card with Snapdragon NPU badge */}
      <div className="relative rounded-3xl p-5 bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/15 overflow-hidden shadow-lg">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#24ffcd]/10 rounded-full blur-2xl pointer-events-none" />
        
        {/* Top Badges */}
        <div className="flex items-center justify-end gap-2 mb-3">
          <span className="text-[10px] font-mono-tech text-[#24ffcd] bg-[#24ffcd]/10 px-2.5 py-1 rounded-full border border-[#24ffcd]/30 font-bold">
            HEXAGON HTP v73
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black text-white tracking-tight leading-tight mb-2">
          Look<span className="text-[#24ffcd]">Lens</span> Vision AI
        </h2>
        <p className="text-xs text-[#c8c6c5] leading-relaxed mb-4">
          100% On-Device Visual Intelligence powered by Snapdragon Hexagon NPU & INT4 MiniCPM-V. Zero cloud latency, zero cloud egress.
        </p>

        {/* Main CTA: Launch Camera */}
        <button
          onClick={onLaunchCamera}
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#ff5352] to-[#ff3b3a] hover:from-[#ff6b6a] hover:to-[#ff5352] text-white font-mono-tech font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,83,82,0.4)] active:scale-95 transition-all"
        >
          <Camera className="w-4 h-4" />
          <span>Launch Vision Camera</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Feature Cards Grid (2x2) */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Card 1: 0ms Cloud Egress */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
          <div className="w-8 h-8 rounded-xl bg-[#ff5352]/10 border border-[#ff5352]/30 flex items-center justify-center text-[#ff5352] mb-2">
            <WifiOff className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-0.5">100% Offline</h4>
            <p className="text-[10px] text-[#929090] leading-tight">No internet needed. Works anywhere.</p>
          </div>
        </div>

        {/* Card 2: 240ms Latency */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
          <div className="w-8 h-8 rounded-xl bg-[#24ffcd]/10 border border-[#24ffcd]/30 flex items-center justify-center text-[#24ffcd] mb-2">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-0.5">~240ms Speed</h4>
            <p className="text-[10px] text-[#929090] leading-tight">Instant Qualcomm Hexagon NPU.</p>
          </div>
        </div>

        {/* Card 3: SQLite Store */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
          <div className="w-8 h-8 rounded-xl bg-[#24ffcd]/10 border border-[#24ffcd]/30 flex items-center justify-center text-[#24ffcd] mb-2">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-0.5">Local Storage</h4>
            <p className="text-[10px] text-[#929090] leading-tight">SQLite encrypted cache.</p>
          </div>
        </div>

        {/* Card 4: INT4 Quantized */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
          <div className="w-8 h-8 rounded-xl bg-[#ff5352]/10 border border-[#ff5352]/30 flex items-center justify-center text-[#ff5352] mb-2">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-0.5">INT4 Weights</h4>
            <p className="text-[10px] text-[#929090] leading-tight">238MB RAM footprint.</p>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Links */}
      <div className="space-y-2">
        <button
          onClick={onOpenArchitecture}
          className="w-full p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#24ffcd]/10 border border-[#24ffcd]/30 flex items-center justify-center text-[#24ffcd]">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <h5 className="text-xs font-bold text-white">NPU Architecture</h5>
              <p className="text-[10px] text-[#929090]">Hexagon pipeline & model specs</p>
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[#24ffcd]" />
        </button>

        <button
          onClick={onOpenFlutterCode}
          className="w-full p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#ff5352]/10 border border-[#ff5352]/30 flex items-center justify-center text-[#ff5352]">
              <Code2 className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <h5 className="text-xs font-bold text-white">Production Flutter Code</h5>
              <p className="text-[10px] text-[#929090]">qnn_service.dart & camera_view.dart</p>
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[#ff5352]" />
        </button>

        <button
          onClick={onOpenDemo}
          className="w-full p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <Play className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <h5 className="text-xs font-bold text-white">Interactive Guided Tour</h5>
              <p className="text-[10px] text-[#929090]">Explore 6 simulated offline scenes</p>
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[#c8c6c5]" />
        </button>
      </div>

      {/* Hardware Attribution */}
      <div className="pt-2 text-center text-[10px] font-mono-tech text-[#929090]">
        <span>QUALCOMM SNAPDRAGON 8 GEN 3 / X ELITE</span>
      </div>
    </div>
  );
};
