class TtsService {
  private synth: SpeechSynthesis | null = null;
  private isSpeakingState = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public isSupported(): boolean {
    return !!this.synth;
  }

  public speak(
    text: string,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (e: any) => void,
    langCode: string = 'en-US'
  ) {
    if (!this.synth) {
      console.warn('Speech synthesis not supported in this environment');
      return;
    }

    this.stop();

    const cleanText = text.replace(/[*#`_~[\]]/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = langCode;

    const voices = this.synth.getVoices();
    const langPrefix = langCode.split('-')[0].toLowerCase();
    
    // Find matching voice for the requested language
    const matchedVoice = voices.find(v => v.lang.toLowerCase().startsWith(langPrefix)) ||
      voices.find(v => v.lang.toLowerCase() === langCode.toLowerCase()) ||
      voices.find(v => v.lang.startsWith('en'));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => {
      this.isSpeakingState = true;
      if (onStart) onStart();
    };

    utterance.onend = () => {
      this.isSpeakingState = false;
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      this.isSpeakingState = false;
      if (onError) onError(e);
    };

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeakingState = false;
    }
  }

  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking || this.isSpeakingState : false;
  }
}

export const ttsService = new TtsService();
