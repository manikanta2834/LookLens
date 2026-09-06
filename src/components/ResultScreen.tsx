import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Bookmark, 
  BookmarkCheck, 
  MessageSquare, 
  ArrowLeft, 
  Copy, 
  Check, 
  Layers, 
  Send, 
  Sparkles, 
  Languages, 
  Eye, 
  Terminal, 
  Loader2, 
  ChevronDown, 
  Globe,
  Share2,
  Pill,
  AlertTriangle,
  Activity,
  ShieldAlert,
  Info,
  Clock,
  Utensils,
  HelpCircle,
  HeartPulse
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScanResult, MedicineDetails } from '../types';
import { ttsService } from '../services/ttsService';
import { translateResultWithAI } from '../services/visionApi';
import { SUPPORTED_LANGUAGES, LanguageOption } from '../data/languages';

interface ResultScreenProps {
  result: ScanResult;
  onBackToCamera: () => void;
  onSaveToHistory: (result: ScanResult) => void;
  onSendFollowUp: (sessionId: string, question: string) => void;
  isSaved?: boolean;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onBackToCamera,
  onSaveToHistory,
  onSendFollowUp,
  isSaved = false,
}) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [savedLocal, setSavedLocal] = useState<boolean>(isSaved);
  const [followUpText, setFollowUpText] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'explanation' | 'insights' | 'ocr' | 'qa'>('explanation');

  // Multilingual state
  const [selectedLang, setSelectedLang] = useState<LanguageOption>(SUPPORTED_LANGUAGES[0]);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [showLangDropdown, setShowLangDropdown] = useState<boolean>(false);

  // Cached or translated content
  const [translatedData, setTranslatedData] = useState<{
    title: string;
    summary: string;
    keyInsights: string[];
    medicineDetails?: MedicineDetails;
  }>({
    title: result.title,
    summary: result.summary,
    keyInsights: result.keyInsights,
    medicineDetails: result.medicineDetails,
  });

  // Translation cache for quick switching
  const [translationCache, setTranslationCache] = useState<Record<string, {
    title: string;
    summary: string;
    keyInsights: string[];
    medicineDetails?: MedicineDetails;
  }>>({
    'en-US': {
      title: result.title,
      summary: result.summary,
      keyInsights: result.keyInsights,
      medicineDetails: result.medicineDetails,
    }
  });

  // Reset or update if result changes
  useEffect(() => {
    setTranslatedData({
      title: result.title,
      summary: result.summary,
      keyInsights: result.keyInsights,
      medicineDetails: result.medicineDetails,
    });
    setTranslationCache({
      [selectedLang.code]: {
        title: result.title,
        summary: result.summary,
        keyInsights: result.keyInsights,
        medicineDetails: result.medicineDetails,
      }
    });
  }, [result.id]);

  const handleLanguageChange = async (lang: LanguageOption) => {
    setSelectedLang(lang);
    setShowLangDropdown(false);

    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    }

    if (lang.code === 'en-US' && translationCache['en-US']) {
      setTranslatedData(translationCache['en-US']);
      return;
    }

    if (translationCache[lang.code]) {
      setTranslatedData(translationCache[lang.code]);
      return;
    }

    // Call translation
    setIsTranslating(true);
    try {
      const translated = await translateResultWithAI(result, lang.name);
      const formatted = {
        title: translated.title,
        summary: translated.explanation,
        keyInsights: translated.keyInsights,
        medicineDetails: translated.medicineDetails || result.medicineDetails,
      };
      setTranslatedData(formatted);
      setTranslationCache(prev => ({
        ...prev,
        [lang.code]: formatted,
      }));
    } catch (err) {
      console.warn('Translation failed', err);
    } finally {
      setIsTranslating(false);
    }
  };

  // TTS Speech Handler with Language & Medicine Purpose emphasis
  const handleToggleSpeech = () => {
    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      let fullSpeech = `${translatedData.title}. `;
      if (translatedData.medicineDetails?.purpose) {
        fullSpeech += `Purpose: ${translatedData.medicineDetails.purpose}. `;
      }
      fullSpeech += `${translatedData.summary}. ${translatedData.keyInsights.join('. ')}`;

      setIsSpeaking(true);
      ttsService.speak(
        fullSpeech,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false),
        () => setIsSpeaking(false),
        selectedLang.code
      );
    }
  };

  const handleSave = () => {
    onSaveToHistory({
      ...result,
      title: translatedData.title,
      summary: translatedData.summary,
      keyInsights: translatedData.keyInsights,
      medicineDetails: translatedData.medicineDetails || result.medicineDetails,
    });
    setSavedLocal(true);
  };

  const handleCopy = () => {
    let text = `${translatedData.title}\nCategory: ${result.category}\nLanguage: ${selectedLang.name} (${selectedLang.nativeName})\n\n`;
    if (translatedData.medicineDetails?.purpose) {
      text += `PRIMARY MEDICAL PURPOSE:\n${translatedData.medicineDetails.purpose}\n\n`;
    }
    if (translatedData.medicineDetails?.dosageGuidelines) {
      text += `DOSAGE & USAGE:\n${translatedData.medicineDetails.dosageGuidelines}\n\n`;
    }
    text += `Explanation:\n${translatedData.summary}\n\nKey Insights:\n${translatedData.keyInsights.map(k => `• ${k}`).join('\n')}\n\nDetected Text:\n${result.ocrText || ''}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFollowUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpText.trim()) return;
    onSendFollowUp(result.id, followUpText.trim());
    setFollowUpText('');
  };

  const handleQuickQuestion = (q: string) => {
    onSendFollowUp(result.id, q);
    setActiveTab('qa');
  };

  const isMedicine = result.category === 'Medicine' || !!translatedData.medicineDetails;
  const med = translatedData.medicineDetails;

  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col bg-[#0c0c0c] select-none overflow-hidden">
      
      {/* Top Mobile App Navigation Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#121212] border-b border-white/10 shrink-0 z-20">
        <button
          onClick={onBackToCamera}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-xs text-white border border-white/10 transition-all font-mono-tech cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#24ffcd]" />
          <span>Camera</span>
        </button>

        {/* Language Selector Dropdown trigger */}
        <div className="relative">
          <button
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#24ffcd]/10 border border-[#24ffcd]/40 text-[#24ffcd] text-xs font-mono-tech font-bold hover:bg-[#24ffcd]/20 transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="max-w-[85px] truncate">{selectedLang.nativeName}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {/* Multilingual Selector Dropdown */}
          <AnimatePresence>
            {showLangDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute right-0 mt-1.5 w-44 max-h-56 overflow-y-auto bg-[#181818] border border-white/20 rounded-xl shadow-2xl z-50 p-1 divide-y divide-white/5"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang)}
                    className={`w-full text-left px-2.5 py-2 text-xs rounded-lg transition-colors flex items-center justify-between font-mono-tech ${
                      selectedLang.code === lang.code
                        ? 'bg-[#24ffcd] text-[#00382b] font-bold'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{lang.nativeName}</span>
                    <span className="text-[10px] opacity-70">({lang.name})</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Scrollable Result Viewport */}
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#0c0c0c] no-scrollbar">
        
        {/* Scanned Image Preview Banner with Bounding Boxes */}
        <div className="relative w-full h-44 sm:h-52 bg-black overflow-hidden border-b border-white/10 shrink-0">
          <img
            src={result.imageUrl}
            alt={result.title}
            className="w-full h-full object-contain bg-[#050505]"
            referrerPolicy="no-referrer"
          />

          {/* SVG Bounding Boxes Overlay */}
          {showBoundingBoxes && result.boundingBoxes && result.boundingBoxes.length > 0 && (
            <div className="absolute inset-0 pointer-events-none">
              {result.boundingBoxes.map((box, idx) => (
                <div
                  key={idx}
                  className="absolute border-2 border-[#24ffcd] bg-[#24ffcd]/10 rounded-sm shadow-[0_0_12px_rgba(36,255,205,0.4)] transition-all duration-300"
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.width}%`,
                    height: `${box.height}%`,
                  }}
                >
                  <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded text-[9px] font-mono-tech font-bold uppercase tracking-wider bg-[#00382b] text-[#24ffcd] border border-[#24ffcd]/60 whitespace-nowrap shadow-md">
                    {box.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Toggle Bounding Boxes Button */}
          {result.boundingBoxes && result.boundingBoxes.length > 0 && (
            <button
              onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
              className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg text-[10px] font-mono-tech border backdrop-blur-md flex items-center gap-1 transition-all cursor-pointer ${
                showBoundingBoxes 
                  ? 'bg-[#24ffcd]/20 border-[#24ffcd] text-[#24ffcd]' 
                  : 'bg-black/70 border-white/20 text-white'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>{showBoundingBoxes ? 'Boxes ON' : 'Boxes OFF'}</span>
            </button>
          )}

          {/* Bottom Image Latency Tag */}
          <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono-tech text-[#24ffcd] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#24ffcd] animate-ping" />
            <span>{result.technicalDetails.latencyMs}ms Inference</span>
          </div>
        </div>

        {/* Main Analysis Body */}
        <div className="p-3 sm:p-4 flex flex-col space-y-3 pb-6">
        
        {/* Category & Confidence Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-bold tracking-wider uppercase bg-[#ff5352]/20 border border-[#ff5352] text-[#ffb3ae] flex items-center gap-1">
              {isMedicine ? <Pill className="w-3 h-3 text-[#ff5352]" /> : null}
              <span>{result.category}</span>
            </span>
            {isMedicine && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-tech font-bold bg-[#24ffcd]/10 border border-[#24ffcd]/30 text-[#24ffcd]">
                Clinical Intelligence
              </span>
            )}
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech text-[#24ffcd] bg-[#24ffcd]/10 border border-[#24ffcd]/30 font-medium">
            {result.technicalDetails.confidence}% CONFIDENCE
          </span>
        </div>

        {/* Quick Language Filter Chips */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[10px] font-mono-tech text-[#929090] shrink-0 mr-1 flex items-center gap-1">
            <Languages className="w-3 h-3 text-[#24ffcd]" />
          </span>
          {SUPPORTED_LANGUAGES.slice(0, 6).map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang)}
              disabled={isTranslating}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-mono-tech whitespace-nowrap transition-all cursor-pointer ${
                selectedLang.code === lang.code
                  ? 'bg-[#24ffcd] text-[#00382b] font-bold shadow-sm'
                  : 'bg-white/5 text-[#c8c6c5] border border-white/10'
              }`}
            >
              {lang.nativeName}
            </button>
          ))}
          <button
            onClick={() => setShowLangDropdown(true)}
            className="px-2 py-0.5 rounded-lg text-[10px] font-mono-tech text-[#24ffcd] bg-[#24ffcd]/10 border border-[#24ffcd]/30 whitespace-nowrap cursor-pointer"
          >
            +More
          </button>
        </div>

        {/* Main Identified Title */}
        <h2 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug">
          {translatedData.title}
        </h2>

        {/* MEDICINE PURPOSE HERO BANNER */}
        {isMedicine && (
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#00382b]/80 via-[#10201a] to-[#0c0c0c] border-2 border-[#24ffcd]/60 shadow-[0_0_20px_rgba(36,255,205,0.15)] flex flex-col space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold uppercase tracking-wider text-[#24ffcd]">
                <HeartPulse className="w-4 h-4 text-[#24ffcd] animate-pulse" />
                <span>Primary Purpose & Medical Uses</span>
              </div>
              {med?.activeSalt && (
                <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-[#24ffcd]/20 text-[#24ffcd] border border-[#24ffcd]/40">
                  {med.activeSalt}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
              {med?.purpose || translatedData.summary}
            </p>

            {/* Conditions Treated Chips */}
            {med?.conditionsTreated && med.conditionsTreated.length > 0 && (
              <div>
                <span className="text-[10px] font-mono-tech text-[#c8c6c5] uppercase tracking-wider block mb-1">
                  Conditions Treated:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {med.conditionsTreated.map((condition, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono-tech bg-black/60 border border-[#24ffcd]/40 text-[#24ffcd]"
                    >
                      ✓ {condition}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Critical Dosage & Empty Stomach Warning */}
            {med?.dosageGuidelines && (
              <div className="pt-2 border-t border-white/10 flex items-start gap-2 text-[11px] text-[#ffdad6] bg-[#ff5352]/10 p-2 rounded-xl border border-[#ff5352]/30">
                <Utensils className="w-3.5 h-3.5 text-[#ff5352] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold font-mono-tech text-[#ff5352] mr-1">DOSAGE & INTAKE:</span>
                  <span>{med.dosageGuidelines}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick Action Tools Bar: Voice Speech, Save, Copy */}
        <div className="flex items-center gap-2 pt-1 pb-2 border-b border-white/10">
          <button
            onClick={handleToggleSpeech}
            disabled={isTranslating}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold font-mono-tech flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isSpeaking
                ? 'bg-[#ff5352] text-white shadow-[0_0_15px_rgba(255,83,82,0.6)] animate-pulse'
                : 'bg-[#24ffcd] text-[#00382b] hover:bg-[#00e0b3] shadow-[0_0_10px_rgba(36,255,205,0.3)]'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="truncate">
              {isSpeaking ? 'Stop Audio' : `Listen Purpose in ${selectedLang.nativeName}`}
            </span>
          </button>

          <button
            onClick={handleSave}
            disabled={savedLocal}
            className={`p-2.5 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
              savedLocal
                ? 'bg-[#24ffcd]/10 border-[#24ffcd]/40 text-[#24ffcd]'
                : 'bg-white/5 hover:bg-white/10 border-white/20 text-white'
            }`}
            title="Save to SQLite"
          >
            {savedLocal ? <BookmarkCheck className="w-4 h-4 text-[#24ffcd]" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <button
            onClick={handleCopy}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            title="Copy Text"
          >
            {copied ? <Check className="w-4 h-4 text-[#24ffcd]" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* MOBILE NAVIGATION TABS */}
        <div className="flex items-center gap-1 p-1 bg-black/60 rounded-xl border border-white/10 overflow-x-auto shrink-0 no-scrollbar">
          <button
            onClick={() => setActiveTab('explanation')}
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'explanation'
                ? 'bg-[#24ffcd] text-[#00382b] shadow-sm'
                : 'text-[#c8c6c5] hover:text-white'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Explanation</span>
          </button>

          <button
            onClick={() => setActiveTab('insights')}
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'insights'
                ? 'bg-[#24ffcd] text-[#00382b] shadow-sm'
                : 'text-[#c8c6c5] hover:text-white'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Details</span>
          </button>

          {result.ocrText && (
            <button
              onClick={() => setActiveTab('ocr')}
              className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'ocr'
                  ? 'bg-[#24ffcd] text-[#00382b] shadow-sm'
                  : 'text-[#c8c6c5] hover:text-white'
              }`}
            >
              <Terminal className="w-3 h-3" />
              <span>OCR</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('qa')}
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'qa'
                ? 'bg-[#ff5352] text-white shadow-sm'
                : 'text-[#c8c6c5] hover:text-white'
            }`}
          >
            <MessageSquare className="w-3 h-3" />
            <span>Q&A</span>
          </button>
        </div>

        {/* Tab Content Section */}
        <div className="mt-2">
          {isTranslating ? (
            <div className="py-8 flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-6 h-6 text-[#24ffcd] animate-spin" />
              <p className="text-[11px] font-mono-tech text-[#24ffcd]">
                Translating to {selectedLang.name}...
              </p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === 'explanation' && (
                <motion.div
                  key={`tab-explanation-${selectedLang.code}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-[#24ffcd]/30 shadow-sm">
                    <h4 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#24ffcd] mb-1.5 flex items-center gap-1">
                      <Info className="w-3 h-3 text-[#24ffcd]" />
                      <span>Detailed Explanation</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-[#f5f2f0] leading-relaxed">
                      {translatedData.summary}
                    </p>
                  </div>

                  {/* Highlights section */}
                  <div>
                    <h4 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#c8c6c5] mb-2 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#24ffcd]" />
                      <span>Key Highlights</span>
                    </h4>
                    <div className="space-y-1.5">
                      {translatedData.keyInsights.map((insight, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2 text-xs text-[#e5e2e1]"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#24ffcd]/10 border border-[#24ffcd]/30 text-[#24ffcd] font-mono-tech font-bold flex items-center justify-center shrink-0 text-[10px]">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{insight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'insights' && (
                <motion.div
                  key={`tab-insights-${selectedLang.code}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-2.5"
                >
                  {isMedicine && med ? (
                    <div className="space-y-2.5">
                      {/* Active Salt & Mechanism */}
                      {med.howItWorks && (
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-[#24ffcd]/30">
                          <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#24ffcd] mb-1">
                            <Activity className="w-3.5 h-3.5 text-[#24ffcd]" />
                            <span>How It Works (Clinical Mechanism)</span>
                          </div>
                          <p className="text-xs text-[#e5e2e1] leading-relaxed">{med.howItWorks}</p>
                        </div>
                      )}

                      {/* Warnings */}
                      {med.keyWarnings && med.keyWarnings.length > 0 && (
                        <div className="p-3 rounded-xl bg-[#ff5352]/10 border border-[#ff5352]/40">
                          <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#ff5352] mb-1.5">
                            <ShieldAlert className="w-3.5 h-3.5 text-[#ff5352]" />
                            <span>Important Warnings & Precautions</span>
                          </div>
                          <ul className="space-y-1 text-xs text-[#ffdad6]">
                            {med.keyWarnings.map((w, wIdx) => (
                              <li key={wIdx} className="flex items-start gap-1.5">
                                <span className="text-[#ff5352] font-bold">•</span>
                                <span>{w}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Side Effects */}
                      {med.sideEffects && med.sideEffects.length > 0 && (
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                          <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#c8c6c5] mb-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-[#ffb3ae]" />
                            <span>Possible Side Effects</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {med.sideEffects.map((se, seIdx) => (
                              <span key={seIdx} className="px-2 py-0.5 rounded bg-black/60 border border-white/15 text-[11px] text-[#e5e2e1]">
                                {se}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}

                  {translatedData.keyInsights.map((insight, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2.5 text-xs text-[#e5e2e1]"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#24ffcd] mt-1.5 shrink-0" />
                      <span className="leading-relaxed">{insight}</span>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'ocr' && (
                <motion.div
                  key="tab-ocr"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono-tech text-[#c8c6c5] uppercase">
                      Detected Text
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(result.ocrText || '');
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      }}
                      className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono-tech text-[#24ffcd] flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </button>
                  </div>
                  <pre className="p-3 rounded-xl bg-[#050505] border border-white/15 text-xs font-mono-tech text-[#24ffcd] whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-[260px]">
                    {result.ocrText}
                  </pre>
                </motion.div>
              )}

              {activeTab === 'qa' && (
                <motion.div
                  key="tab-qa"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col space-y-3"
                >
                  <div className="space-y-2 overflow-y-auto max-h-[220px]">
                    <div className="p-2.5 rounded-xl bg-[#24ffcd]/10 border border-[#24ffcd]/30 text-xs text-[#e5e2e1]">
                      <p className="font-mono-tech font-bold text-[#24ffcd] text-[11px] mb-0.5">
                        LOOKLENS AI ASSISTANT
                      </p>
                      <p className="text-[11px] text-[#c8c6c5]">
                        Ask anything about "{translatedData.title}" in {selectedLang.nativeName} or English.
                      </p>
                    </div>

                    {/* Quick Medicine Questions */}
                    {isMedicine && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <button
                          onClick={() => handleQuickQuestion('What is the purpose and what does it treat?')}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-mono-tech bg-white/5 hover:bg-[#24ffcd]/20 border border-white/10 hover:border-[#24ffcd] text-[#24ffcd] transition-all text-left cursor-pointer"
                        >
                          ❓ What is the purpose?
                        </button>
                        <button
                          onClick={() => handleQuickQuestion('How and when should I take this medicine? (Food/empty stomach)')}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-mono-tech bg-white/5 hover:bg-[#24ffcd]/20 border border-white/10 hover:border-[#24ffcd] text-[#24ffcd] transition-all text-left cursor-pointer"
                        >
                          ⏰ How to take & food timing?
                        </button>
                        <button
                          onClick={() => handleQuickQuestion('Can I take this with fruit juices or grapefruit?')}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-mono-tech bg-white/5 hover:bg-[#24ffcd]/20 border border-white/10 hover:border-[#24ffcd] text-[#24ffcd] transition-all text-left cursor-pointer"
                        >
                          ⚠️ Can I drink fruit juice?
                        </button>
                        <button
                          onClick={() => handleQuickQuestion('What are the possible side effects of this medicine?')}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-mono-tech bg-white/5 hover:bg-[#24ffcd]/20 border border-white/10 hover:border-[#24ffcd] text-[#24ffcd] transition-all text-left cursor-pointer"
                        >
                          🚨 Any side effects?
                        </button>
                      </div>
                    )}

                    {result.followUps && result.followUps.map((msg, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-xl text-xs ${
                          msg.sender === 'user'
                            ? 'bg-[#ff5352]/20 border border-[#ff5352]/40 text-[#ffdad6] ml-4'
                            : 'bg-white/[0.05] border border-white/10 text-[#e5e2e1] mr-4'
                        }`}
                      >
                        <div className="font-mono-tech text-[9px] text-[#c8c6c5] mb-0.5 font-bold">
                          {msg.sender === 'user' ? 'YOU' : 'LOOKLENS'}
                        </div>
                        <div className="leading-relaxed">{msg.message}</div>
                      </div>
                    ))}
                  </div>

                  {/* Question Input Form */}
                  <form onSubmit={handleFollowUpSubmit} className="relative mt-2">
                    <input
                      type="text"
                      value={followUpText}
                      onChange={(e) => setFollowUpText(e.target.value)}
                      placeholder={`Ask in ${selectedLang.nativeName}...`}
                      className="w-full py-2.5 pl-3 pr-10 rounded-xl bg-[#181818] border border-white/20 focus:border-[#24ffcd] text-xs text-white placeholder:text-[#929090] outline-none font-mono-tech"
                    />
                    <button
                      type="submit"
                      disabled={!followUpText.trim()}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-[#24ffcd] text-[#00382b] font-bold disabled:opacity-30 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  </div>
  );
};
