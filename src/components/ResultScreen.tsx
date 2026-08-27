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
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScanResult } from '../types';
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
  }>({
    title: result.title,
    summary: result.summary,
    keyInsights: result.keyInsights,
  });

  // Translation cache for quick switching
  const [translationCache, setTranslationCache] = useState<Record<string, {
    title: string;
    summary: string;
    keyInsights: string[];
  }>>({
    'en-US': {
      title: result.title,
      summary: result.summary,
      keyInsights: result.keyInsights,
    }
  });

  // Reset or update if result changes
  useEffect(() => {
    setTranslatedData({
      title: result.title,
      summary: result.summary,
      keyInsights: result.keyInsights,
    });
    setTranslationCache({
      [selectedLang.code]: {
        title: result.title,
        summary: result.summary,
        keyInsights: result.keyInsights,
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

  // TTS Speech Handler with Language
  const handleToggleSpeech = () => {
    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      const fullSpeech = `${translatedData.title}. ${translatedData.summary}. ${translatedData.keyInsights.join('. ')}`;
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
    });
    setSavedLocal(true);
  };

  const handleCopy = () => {
    const text = `${translatedData.title}\nCategory: ${result.category}\nLanguage: ${selectedLang.name} (${selectedLang.nativeName})\n\nExplanation:\n${translatedData.summary}\n\nKey Insights:\n${translatedData.keyInsights.map(k => `• ${k}`).join('\n')}\n\nDetected Text:\n${result.ocrText || ''}`;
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

  return (
    <div className="w-full flex flex-col bg-[#0c0c0c] min-h-full select-none pb-6">
      
      {/* Top Mobile App Navigation Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between p-3 bg-[#0c0c0c]/90 backdrop-blur-md border-b border-white/10">
        <button
          onClick={onBackToCamera}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono-tech transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Camera</span>
        </button>

        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-[#24ffcd]/40 text-[#24ffcd] text-xs font-mono-tech transition-all shadow"
          >
            <Globe className="w-3.5 h-3.5 text-[#24ffcd]" />
            <span className="font-bold">{selectedLang.nativeName}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showLangDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showLangDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 max-h-60 overflow-y-auto bg-[#181818] border border-white/20 rounded-2xl p-1.5 shadow-2xl z-50">
              <div className="px-2 py-1 text-[10px] font-mono-tech font-bold text-[#929090] uppercase tracking-wider border-b border-white/10 mb-1">
                Translate Language
              </div>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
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
      </div>

      {/* Captured Image Preview with Bounding Box HUD */}
      <div className="relative w-full aspect-[4/3] bg-black overflow-hidden border-b border-white/10 flex items-center justify-center">
        <img
          src={result.imageUrl}
          alt={result.title}
          className="w-full h-full object-contain"
        />

        {/* Bounding Box HUD Overlays */}
        {showBoundingBoxes && result.boundingBoxes && result.boundingBoxes.map((box, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            style={{
              top: `${box.y}%`,
              left: `${box.x}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
            className="absolute border-2 border-[#24ffcd] bg-[#24ffcd]/15 rounded-sm pointer-events-none shadow-[0_0_15px_rgba(36,255,205,0.3)]"
          >
            <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-[#0a0a0a]/90 text-[9px] font-mono-tech font-bold text-[#24ffcd] border border-[#24ffcd]/60 whitespace-nowrap shadow">
              {box.label}
            </span>
          </motion.div>
        ))}

        {/* Top-Right Bounding Box Toggle Pill */}
        {result.boundingBoxes && result.boundingBoxes.length > 0 && (
          <button
            onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
            className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg text-[10px] font-mono-tech border backdrop-blur-md flex items-center gap-1 transition-all ${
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
      <div className="p-4 flex flex-col space-y-3.5">
        
        {/* Category & Confidence Badge */}
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-bold tracking-wider uppercase bg-[#ff5352]/20 border border-[#ff5352] text-[#ffb3ae]">
            {result.category}
          </span>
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
              className={`px-2 py-0.5 rounded-lg text-[11px] font-mono-tech whitespace-nowrap transition-all ${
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
            className="px-2 py-0.5 rounded-lg text-[10px] font-mono-tech text-[#24ffcd] bg-[#24ffcd]/10 border border-[#24ffcd]/30 whitespace-nowrap"
          >
            +More
          </button>
        </div>

        {/* Main Identified Title */}
        <h2 className="text-xl font-black text-white tracking-tight leading-snug">
          {translatedData.title}
        </h2>

        {/* Quick Action Tools Bar: Voice Speech, Save, Copy */}
        <div className="flex items-center gap-2 pt-1 pb-2 border-b border-white/10">
          <button
            onClick={handleToggleSpeech}
            disabled={isTranslating}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold font-mono-tech flex items-center justify-center gap-2 transition-all ${
              isSpeaking
                ? 'bg-[#ff5352] text-white shadow-[0_0_15px_rgba(255,83,82,0.6)] animate-pulse'
                : 'bg-[#24ffcd] text-[#00382b] hover:bg-[#00e0b3] shadow-[0_0_10px_rgba(36,255,205,0.3)]'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="truncate">
              {isSpeaking ? 'Stop Audio' : `Listen in ${selectedLang.nativeName}`}
            </span>
          </button>

          <button
            onClick={handleSave}
            disabled={savedLocal}
            className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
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
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/20 text-white flex items-center justify-center transition-all"
            title="Copy Text"
          >
            {copied ? <Check className="w-4 h-4 text-[#24ffcd]" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* MOBILE NAVIGATION TABS */}
        <div className="flex items-center gap-1 p-1 bg-black/60 rounded-xl border border-white/10 overflow-x-auto shrink-0 no-scrollbar">
          <button
            onClick={() => setActiveTab('explanation')}
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap ${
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
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap ${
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
              className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap ${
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
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap ${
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
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#24ffcd]/30 shadow-sm">
                    <p className="text-sm text-[#f5f2f0] leading-relaxed">
                      {translatedData.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#c8c6c5] mb-2 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#24ffcd]" />
                      <span>Key Highlights</span>
                    </h4>
                    <div className="space-y-1.5">
                      {translatedData.keyInsights.slice(0, 3).map((insight, idx) => (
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
                  className="space-y-2"
                >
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
                      className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono-tech text-[#24ffcd] flex items-center gap-1"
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
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-[#24ffcd] text-[#00382b] font-bold disabled:opacity-30"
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
  );
};
