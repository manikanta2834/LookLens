import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  X, 
  Smartphone, 
  Cpu, 
  Volume2, 
  Database, 
  WifiOff, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface DemoTourModalProps {
  onClose: () => void;
  onLaunchLiveCamera: () => void;
}

export const DemoTourModal: React.FC<DemoTourModalProps> = ({ onClose, onLaunchLiveCamera }) => {
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const steps = [
    {
      title: '1. True Airplane Mode Trigger',
      desc: 'Device operates with 0.00kb/s network egress. Camera frames feed straight to Snapdragon Hexagon DSP.',
      icon: WifiOff,
      color: '#ff5352',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80',
      telemetry: 'NETWORK: 0.0 KB/s • SENSORS: ACTIVE'
    },
    {
      title: '2. Snapdragon NPU Execution (240ms)',
      desc: 'MiniCPM-V 2.6 INT4 weights (238MB) execute via QNN Execution Provider with sub-250ms latency.',
      icon: Cpu,
      color: '#24ffcd',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80',
      telemetry: 'QUALCOMM HTP v73 • 38.4 TOKENS/SEC'
    },
    {
      title: '3. Grounded Entity Parsing & TTS Voice',
      desc: 'Immediate optical character recognition, dosage extraction, and synthesized audio voice readout.',
      icon: Volume2,
      color: '#24ffcd',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80',
      telemetry: 'TTS: 44.1kHz • CONFIDENCE: 99.4%'
    },
    {
      title: '4. Zero-Cloud SQLite Persistence',
      desc: 'Scan logs, timestamps, and follow-up threads saved directly to local on-device SQLite database.',
      icon: Database,
      color: '#ff5352',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80',
      telemetry: 'SQLITE STORE: looklens_history.db'
    }
  ];

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setStep((prev) => (prev + 1) % steps.length);
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const current = steps[step];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0c0c0c] border border-white/20 rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#141414] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#ff5352]/20 border border-[#ff5352]/40 flex items-center justify-center text-[#ff5352]">
              <Play className="w-4 h-4 fill-[#ff5352]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white tracking-tight">
                30-Second Interactive LookLens Demo
              </h2>
              <p className="text-xs text-[#c8c6c5]">
                How LookLens delivers 100% on-device multimodal visual intelligence
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video / Stage Canvas */}
        <div className="relative w-full aspect-video bg-[#050505] overflow-hidden flex items-center justify-center">
          {/* Background Image */}
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover scale-105 filter brightness-50 transition-all duration-700"
          />

          {/* HUD Corner Brackets */}
          <div className="hud-bracket-tl m-6 z-10" />
          <div className="hud-bracket-tr m-6 z-10" />
          <div className="hud-bracket-bl m-6 z-10" />
          <div className="hud-bracket-br m-6 z-10" />

          {/* Center Stage Card Overlay */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-black/40">
            <motion.div
              key={step}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="max-w-md p-6 rounded-2xl bg-[#111111]/90 backdrop-blur-xl border border-white/15 shadow-2xl"
            >
              <div 
                className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: `${current.color}20`, border: `1px solid ${current.color}50`, color: current.color }}
              >
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-bold text-white mb-1.5">
                {current.title}
              </h3>
              <p className="text-xs text-[#c8c6c5] leading-relaxed mb-3">
                {current.desc}
              </p>

              <div 
                className="font-mono-tech text-[10px] font-bold tracking-wider px-3 py-1 rounded-full border inline-block"
                style={{ color: current.color, borderColor: `${current.color}40`, backgroundColor: `${current.color}10` }}
              >
                {current.telemetry}
              </div>
            </motion.div>
          </div>

          {/* Step Progress Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`h-2 rounded-full transition-all ${
                  step === i ? 'w-8 bg-[#24ffcd]' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="p-4 bg-[#141414] border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
            </button>
            <button
              onClick={() => setStep(0)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              onLaunchLiveCamera();
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#ff5352] hover:bg-[#ff3b3a] flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(255,83,82,0.4)]"
          >
            <span>Try Live Simulator Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
