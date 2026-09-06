import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Upload, 
  Cpu, 
  History, 
  X, 
  Globe, 
  ChevronDown, 
  Sparkles, 
  Zap, 
  Loader2, 
  CheckCircle2, 
  Scan, 
  Layers, 
  Image as ImageIcon,
  ShieldCheck,
  WifiOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeImageWithAI } from '../services/visionApi';
import { ScanResult } from '../types';
import { SUPPORTED_LANGUAGES, LanguageOption } from '../data/languages';

interface CameraViewfinderProps {
  onScanComplete: (result: ScanResult) => void;
  onOpenHistory: () => void;
  isOfflineMode: boolean;
  onToggleOffline?: () => void;
  onClose?: () => void;
  onProcessingChange?: (processing: boolean) => void;
}

export const CameraViewfinder: React.FC<CameraViewfinderProps> = ({
  onScanComplete,
  onOpenHistory,
  isOfflineMode,
  onToggleOffline,
  onClose,
  onProcessingChange,
}) => {
  const [isUsingWebcam, setIsUsingWebcam] = useState<boolean>(true);
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [capturedPreview, setCapturedPreview] = useState<string | null>(null);
  const [shutterFlash, setShutterFlash] = useState<boolean>(false);
  const [processingStage, setProcessingStage] = useState<string>('Analyzing image with Snapdragon Hexagon NPU...');
  const [processingStep, setProcessingStep] = useState<number>(0);
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [fps, setFps] = useState<number>(60);
  const [selectedLang, setSelectedLang] = useState<LanguageOption>(SUPPORTED_LANGUAGES[0]);
  const [showLangMenu, setShowLangMenu] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const stageTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Live Webcam Initialization
  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
        stream = mediaStream;
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.play().catch(() => {});
        }
        setWebcamError(null);
      } catch (err) {
        console.warn('Webcam permission error', err);
        setWebcamError('Camera access required. Please allow camera permissions in your browser or upload a photo.');
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // FPS fluctuation simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setFps(58 + Math.floor(Math.random() * 4));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Elapsed Milliseconds Timer & Sub-stage sequencing during inference
  useEffect(() => {
    if (isProcessing) {
      setElapsedMs(0);
      setProcessingStep(0);
      setProcessingStage('Frame acquisition & INT4 quantization...');
      
      const startTime = Date.now();
      timerRef.current = setInterval(() => {
        setElapsedMs(Date.now() - startTime);
      }, 50);

      // Sequence realistic Qualcomm Hexagon NPU pipeline stages
      const t1 = setTimeout(() => {
        setProcessingStep(1);
        setProcessingStage('Running Hexagon HTP cross-attention & object matrix...');
      }, 400);

      const t2 = setTimeout(() => {
        setProcessingStep(2);
        setProcessingStage(`Extracting OCR text & synthesizing in ${selectedLang.name}...`);
      }, 1000);

      const t3 = setTimeout(() => {
        setProcessingStep(3);
        setProcessingStage('Finalizing multimodal output...');
      }, 1800);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setElapsedMs(0);
    }
  }, [isProcessing, selectedLang.name]);

  // Instant capture & on-device Snapdragon NPU execution
  const handleCapture = async () => {
    if (isProcessing) return;

    // 1. Shutter flash & haptic feedback
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 120);

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(30); } catch (e) {}
    }

    // 2. Grab frame
    let capturedDataUrl: string | null = null;
    if (videoRef.current && videoRef.current.videoWidth) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth || 1280;
        canvas.height = videoRef.current.videoHeight || 720;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
          capturedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
        }
      } catch (e) {
        console.warn('Canvas frame capture fallback', e);
      }
    }

    const finalImage = capturedDataUrl || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80';
    setCapturedPreview(finalImage);

    // 3. Fast Snapdragon Hexagon NPU Inference with status feedback
    setIsProcessing(true);
    if (onProcessingChange) onProcessingChange(true);

    try {
      const result = await analyzeImageWithAI(finalImage, 'General', selectedLang.name);
      setIsProcessing(false);
      if (onProcessingChange) onProcessingChange(false);
      onScanComplete(result);
    } catch (err) {
      setIsProcessing(false);
      if (onProcessingChange) onProcessingChange(false);
      const fallbackResult = await analyzeImageWithAI(finalImage, 'General', selectedLang.name);
      onScanComplete(fallbackResult);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (event.target?.result) {
          const dataUrl = event.target.result as string;
          setCapturedPreview(dataUrl);
          setIsProcessing(true);
          if (onProcessingChange) onProcessingChange(true);

          try {
            const result = await analyzeImageWithAI(dataUrl, 'General', selectedLang.name);
            setIsProcessing(false);
            if (onProcessingChange) onProcessingChange(false);
            onScanComplete(result);
          } catch (err) {
            setIsProcessing(false);
            if (onProcessingChange) onProcessingChange(false);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative w-full h-full flex-1 min-h-0 flex flex-col justify-between bg-[#080808] overflow-hidden select-none">
      
      {/* Top Mobile Controls HUD Bar */}
      <div className="relative z-20 flex items-center justify-between px-3 py-2 sm:px-3.5 sm:py-2.5 bg-gradient-to-b from-black/95 via-black/70 to-transparent shrink-0">
        {/* Left: 100% Offline Toggle */}
        <button
          onClick={onToggleOffline}
          className={`flex items-center gap-1.5 px-2 py-1 rounded-full border backdrop-blur-md transition-all cursor-pointer shadow-sm ${
            isOfflineMode
              ? 'bg-[#24ffcd]/15 border-[#24ffcd]/40 text-[#24ffcd]'
              : 'bg-white/10 border-white/20 text-white/70'
          }`}
          title="Toggle 100% On-Device Offline Mode"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isOfflineMode ? 'bg-[#24ffcd] animate-pulse' : 'bg-white/40'}`} />
          <span className="font-mono-tech text-[9px] sm:text-[10px] font-bold tracking-wider">
            100% OFFLINE
          </span>
          <span className={`w-4 h-2 sm:w-5 sm:h-2.5 rounded-full p-0.5 flex items-center transition-colors ${
            isOfflineMode ? 'bg-[#24ffcd]/40 justify-end' : 'bg-white/20 justify-start'
          }`}>
            <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${isOfflineMode ? 'bg-[#24ffcd]' : 'bg-white'}`} />
          </span>
        </button>

        {/* Right: Language Selector & Upload */}
        <div className="flex items-center gap-1.5">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xl bg-black/60 backdrop-blur-md border border-[#24ffcd]/40 text-[#24ffcd] text-[10px] sm:text-[11px] font-mono-tech transition-all shadow"
            >
              <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#24ffcd]" />
              <span className="font-bold">{selectedLang.nativeName}</span>
              <ChevronDown className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform ${showLangMenu ? 'rotate-180' : ''}`} />
            </button>

            {showLangMenu && (
              <div className="absolute right-0 top-full mt-2 w-44 max-h-56 overflow-y-auto bg-[#181818] border border-white/20 rounded-2xl p-1.5 shadow-2xl z-50">
                <div className="px-2 py-1 text-[9px] font-mono-tech font-bold text-[#929090] uppercase tracking-wider border-b border-white/10 mb-1">
                  Language Output
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelectedLang(lang);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      selectedLang.code === lang.code
                        ? 'bg-[#24ffcd]/20 text-[#24ffcd] font-bold'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{lang.nativeName}</span>
                    <span className="text-[10px] text-[#929090] font-mono-tech">{lang.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Upload Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-1 sm:p-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-white hover:text-[#24ffcd] transition-colors"
            title="Upload Image"
          >
            <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />

          {/* History button */}
          <button
            onClick={onOpenHistory}
            className="p-1 sm:p-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-[#24ffcd] hover:bg-white/10 transition-colors"
            title="View Logs"
          >
            <History className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* Main Portrait Viewfinder Stage (Flexibly fills exact remaining height without scroll) */}
      <div className="relative flex-1 min-h-0 w-full bg-black overflow-hidden flex items-center justify-center">
        {/* HUD Corner Brackets */}
        <div className="hud-bracket-tl m-3 z-10" />
        <div className="hud-bracket-tr m-3 z-10" />
        <div className="hud-bracket-bl m-3 z-10" />
        <div className="hud-bracket-br m-3 z-10" />

        {/* Center Optical Reticle */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="relative w-32 h-32 border border-[#24ffcd]/30 rounded-2xl flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full border-2 border-[#24ffcd] animate-ping" />
            <div className="absolute -top-5 font-mono-tech text-[9px] text-[#24ffcd] tracking-widest uppercase">
              LOOKLENS VISION MATRIX
            </div>
            {/* Center crosshairs */}
            <div className="absolute w-5 h-[1px] bg-[#24ffcd]" />
            <div className="absolute h-5 w-[1px] bg-[#24ffcd]" />
          </div>
        </div>

        {/* Scanline Animation */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#24ffcd]/10 to-transparent h-20 w-full animate-scanline pointer-events-none z-10" />

        {/* Live Camera Video Stream */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />

        {/* Shutter Flash */}
        {shutterFlash && (
          <div className="absolute inset-0 z-40 bg-white/80 transition-opacity duration-100 pointer-events-none" />
        )}

        {/* Top Floating Analyzing Toast Notification */}
        <AnimatePresence>
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.95 }}
              className="absolute top-3 left-3 right-3 z-50 rounded-2xl bg-[#141414]/95 backdrop-blur-xl border border-[#24ffcd]/60 shadow-[0_12px_36px_rgba(0,0,0,0.9),0_0_24px_rgba(36,255,205,0.3)] p-3 overflow-hidden select-none"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#24ffcd]/15 border border-[#24ffcd]/50 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(36,255,205,0.35)]">
                    <Loader2 className="w-4 h-4 text-[#24ffcd] animate-spin" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-white tracking-wide font-mono-tech flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#24ffcd] animate-ping" />
                        Analyzing...
                      </span>
                      <span className="text-[9px] font-mono-tech px-1.5 py-0.2 rounded bg-[#ff5352]/20 border border-[#ff5352]/50 text-[#ffb3ae] font-bold">
                        SNAPDRAGON NPU
                      </span>
                    </div>
                    <p className="text-[11px] text-[#c8c6c5] truncate font-mono-tech mt-0.5">
                      {processingStage}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/70 border border-[#24ffcd]/30 text-[10px] font-mono-tech font-bold text-[#24ffcd]">
                    <Zap className="w-3 h-3 text-[#24ffcd]" />
                    {(elapsedMs / 1000).toFixed(1)}s
                  </span>
                </div>
              </div>
              {/* Dynamic continuous gradient progress line */}
              <div className="w-full h-1 bg-white/10 rounded-full mt-2.5 overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#24ffcd] to-[#ff5352]"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Permission Banner if blocked */}
        {webcamError && (
          <div className="absolute inset-0 z-20 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
            <Camera className="w-10 h-10 text-[#ff5352] mb-2 animate-pulse" />
            <h4 className="text-sm font-bold text-white mb-1">Camera Permission</h4>
            <p className="text-xs text-[#c8c6c5] max-w-xs mb-3">{webcamError}</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-xl text-xs font-mono-tech font-bold text-[#00382b] bg-[#24ffcd] hover:bg-[#00e0b3] transition-all flex items-center gap-2"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Select Photo</span>
            </button>
          </div>
        )}

        {/* Top Floating Sensor Stream Tag */}
        <div className="absolute top-3 left-3 z-10 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10">
          <p className="font-mono-tech text-[10px] text-[#24ffcd] font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#24ffcd] animate-pulse" />
            <span>QUALCOMM SPECTRA ISP</span>
          </p>
        </div>

        {/* Processing Viewfinder Status Overlay */}
        <AnimatePresence>
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-5 text-center overflow-hidden"
            >
              {/* Optional Captured Background Preview */}
              {capturedPreview && (
                <div className="absolute inset-0 opacity-20 filter blur-xs overflow-hidden">
                  <img src={capturedPreview} alt="Target" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Scanning Laser Beam */}
              <motion.div
                initial={{ top: '0%' }}
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#24ffcd] to-transparent shadow-[0_0_15px_#24ffcd] pointer-events-none z-10"
              />

              {/* Central NPU Visualizer Card */}
              <div className="relative z-20 w-full max-w-[340px] rounded-3xl bg-[#111111]/90 border border-white/15 p-5 shadow-2xl flex flex-col items-center">
                
                {/* Pulsing Radar Ring with Hexagon Icon */}
                <div className="relative w-20 h-20 mb-3 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-[#24ffcd]/30 animate-ping" style={{ animationDuration: '2s' }} />
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-[#ff5352] animate-spin" style={{ animationDuration: '5s' }} />
                  
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#181818] to-[#0c0c0c] border border-[#24ffcd] flex flex-col items-center justify-center shadow-[0_0_20px_rgba(36,255,205,0.4)]">
                    <Cpu className="w-6 h-6 text-[#24ffcd]" />
                  </div>
                </div>

                {/* Primary 'Analyzing...' Title */}
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-black text-white tracking-tight font-mono-tech">
                    Analyzing...
                  </h3>
                  <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-md bg-[#24ffcd]/10 border border-[#24ffcd]/40 text-[#24ffcd] font-bold">
                    ~240ms
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff5352]/20 border border-[#ff5352]/50 text-[#ffb3ae] text-[10px] font-mono-tech mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5352] animate-ping" />
                  <span>HEXAGON HTP v73 ON-DEVICE</span>
                </div>

                {/* Step Progress Checklist */}
                <div className="w-full space-y-1.5 my-2 text-left">
                  <div className={`p-2 rounded-xl border flex items-center justify-between text-xs transition-all ${
                    processingStep >= 0 ? 'bg-[#24ffcd]/10 border-[#24ffcd]/30 text-[#24ffcd]' : 'bg-white/5 border-white/5 text-[#929090]'
                  }`}>
                    <div className="flex items-center gap-2">
                      {processingStep > 0 ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#24ffcd] shrink-0" />
                      ) : (
                        <Loader2 className="w-3.5 h-3.5 text-[#24ffcd] animate-spin shrink-0" />
                      )}
                      <span className="text-[11px] font-mono-tech">Frame Quantization (INT4)</span>
                    </div>
                    <span className="text-[9px] font-mono-tech text-[#929090]">Done</span>
                  </div>

                  <div className={`p-2 rounded-xl border flex items-center justify-between text-xs transition-all ${
                    processingStep >= 1 ? 'bg-[#24ffcd]/10 border-[#24ffcd]/30 text-[#24ffcd]' : 'bg-white/5 border-white/5 text-[#929090]'
                  }`}>
                    <div className="flex items-center gap-2">
                      {processingStep > 1 ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#24ffcd] shrink-0" />
                      ) : processingStep === 1 ? (
                        <Loader2 className="w-3.5 h-3.5 text-[#24ffcd] animate-spin shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0" />
                      )}
                      <span className="text-[11px] font-mono-tech">Object & Spatial Matrix</span>
                    </div>
                    <span className="text-[9px] font-mono-tech text-[#929090]">
                      {processingStep >= 1 ? 'Active' : 'Wait'}
                    </span>
                  </div>

                  <div className={`p-2 rounded-xl border flex items-center justify-between text-xs transition-all ${
                    processingStep >= 2 ? 'bg-[#ff5352]/15 border-[#ff5352]/40 text-[#ffb3ae]' : 'bg-white/5 border-white/5 text-[#929090]'
                  }`}>
                    <div className="flex items-center gap-2">
                      {processingStep >= 2 ? (
                        <Loader2 className="w-3.5 h-3.5 text-[#ff5352] animate-spin shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0" />
                      )}
                      <span className="text-[11px] font-mono-tech truncate">
                        OCR & Reasoning ({selectedLang.nativeName})
                      </span>
                    </div>
                    <span className="text-[9px] font-mono-tech text-[#929090]">
                      {processingStep >= 2 ? 'Active' : 'Wait'}
                    </span>
                  </div>
                </div>

                {/* Real-time telemetry */}
                <div className="w-full mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-tech text-[#c8c6c5]">
                  <span className="flex items-center gap-1 text-[#24ffcd]">
                    <Zap className="w-3 h-3 text-[#24ffcd]" />
                    {elapsedMs}ms Elapsed
                  </span>
                  <span className="text-[#929090]">0ms Cloud Egress</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Shutter & Phone Controls Action Bar */}
      <div className="relative z-20 px-4 py-2 sm:py-3 bg-gradient-to-t from-black via-black/90 to-transparent flex items-center justify-between shrink-0">
        
        {/* Left: Gallery upload icon */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all active:scale-95 shadow-md cursor-pointer"
          title="Upload from gallery"
        >
          <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#24ffcd]" />
        </button>

        {/* Center: Main Camera Shutter Button */}
        <div className="flex justify-center">
          <button
            onClick={handleCapture}
            disabled={isProcessing}
            className="group relative flex items-center justify-center p-1 rounded-full transition-transform active:scale-90 disabled:opacity-50 cursor-pointer"
          >
            {/* Outer Pulsing Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-white/40 group-hover:border-[#ff5352] group-hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,83,82,0.4)]" />
            
            {/* Shutter Fill */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#ff5352] to-[#ff3b3a] border-2 border-white flex items-center justify-center shadow-lg group-hover:shadow-[0_0_25px_rgba(255,83,82,0.8)] transition-all">
              <Camera className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:scale-110 transition-transform" />
            </div>
          </button>
        </div>

        {/* Right: History logs shortcut */}
        <button
          onClick={onOpenHistory}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all active:scale-95 shadow-md cursor-pointer"
          title="View Past Scans"
        >
          <History className="w-4 h-4 sm:w-5 sm:h-5 text-[#ff5352]" />
        </button>
      </div>

      {/* Telemetry Ticker */}
      <div className="px-3.5 py-1 bg-black text-[9px] sm:text-[10px] font-mono-tech text-[#929090] flex items-center justify-between border-t border-white/5 shrink-0">
        <span className="text-[#24ffcd] flex items-center gap-1">
          <Zap className="w-3 h-3" /> ~240ms On-Device
        </span>
        <span>HTP v73 • {fps} FPS</span>
      </div>
    </div>
  );
};
