import React, { useState, useEffect } from 'react';
import { PhoneContainer } from './components/PhoneContainer';
import { HeroShowcase } from './components/HeroShowcase';
import { CameraViewfinder } from './components/CameraViewfinder';
import { ResultScreen } from './components/ResultScreen';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ArchitectureModal } from './components/ArchitectureModal';
import { FlutterCodeViewerModal } from './components/FlutterCodeViewerModal';
import { DemoTourModal } from './components/DemoTourModal';
import { ScanResult } from './types';
import { getStoredSessions, saveSession, deleteSession, appendFollowUp } from './services/historyStorage';
import { askFollowUpQuestion } from './services/visionApi';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'showcase' | 'camera' | 'history' | 'architecture' | 'code'>('camera');
  const [currentScan, setCurrentScan] = useState<ScanResult | null>(null);
  const [sessions, setSessions] = useState<ScanResult[]>([]);
  const [activeModal, setActiveModal] = useState<'architecture' | 'code' | 'demo' | null>(null);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(true);
  const [savedScanIds, setSavedScanIds] = useState<Set<string>>(new Set());
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Load sessions from SQLite simulation storage on start
  useEffect(() => {
    const loaded = getStoredSessions();
    setSessions(loaded);
    setSavedScanIds(new Set(loaded.map(s => s.id)));
  }, []);

  const handleScanComplete = (result: ScanResult) => {
    setCurrentScan(result);
    // Auto-persist to SQLite store
    const updated = saveSession(result);
    setSessions(updated);
    setSavedScanIds(prev => new Set([...prev, result.id]));
    setActiveTab('camera');
  };

  const handleSaveToHistory = (result: ScanResult) => {
    const updated = saveSession(result);
    setSessions(updated);
    setSavedScanIds(prev => new Set([...prev, result.id]));
  };

  const handleDeleteSession = (id: string) => {
    const updated = deleteSession(id);
    setSessions(updated);
    setSavedScanIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (currentScan?.id === id) {
      setCurrentScan(null);
    }
  };

  const handleSendFollowUp = async (sessionId: string, question: string) => {
    // 1. Add user query
    appendFollowUp(sessionId, 'user', question);
    setSessions(getStoredSessions());
    if (currentScan?.id === sessionId) {
      setCurrentScan(prev => prev ? {
        ...prev,
        followUps: [...(prev.followUps || []), { sender: 'user', message: question, timestamp: Date.now() }]
      } : null);
    }

    // 2. Generate on-device response
    if (currentScan) {
      const reply = await askFollowUpQuestion(question, currentScan);
      const updated = appendFollowUp(sessionId, 'ai', reply);
      if (updated) {
        setSessions(getStoredSessions());
        if (currentScan?.id === sessionId) {
          setCurrentScan({ ...updated });
        }
      }
    }
  };

  const handleSelectTab = (tab: 'showcase' | 'camera' | 'history' | 'architecture' | 'code') => {
    if (tab === 'architecture') {
      setActiveModal('architecture');
    } else if (tab === 'code') {
      setActiveModal('code');
    } else {
      setActiveTab(tab);
      if (tab === 'camera' && currentScan) {
        // If clicking camera again, keep or return to camera viewfinder
      }
    }
  };

  return (
    <PhoneContainer
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      isProcessing={isProcessing}
      historyCount={sessions.length}
    >
      {/* Screen Routing */}
      {activeTab === 'showcase' && (
        <HeroShowcase
          onLaunchCamera={() => {
            setCurrentScan(null);
            setActiveTab('camera');
          }}
          onOpenArchitecture={() => setActiveModal('architecture')}
          onOpenDemo={() => setActiveModal('demo')}
          onOpenFlutterCode={() => setActiveModal('code')}
        />
      )}

      {activeTab === 'camera' && (
        <div className="w-full flex-1 flex flex-col">
          {currentScan ? (
            <ResultScreen
              result={currentScan}
              onBackToCamera={() => setCurrentScan(null)}
              onSaveToHistory={handleSaveToHistory}
              onSendFollowUp={handleSendFollowUp}
              isSaved={savedScanIds.has(currentScan.id)}
            />
          ) : (
            <CameraViewfinder
              onScanComplete={handleScanComplete}
              onOpenHistory={() => setActiveTab('history')}
              isOfflineMode={isOfflineMode}
              onToggleOffline={() => setIsOfflineMode(!isOfflineMode)}
              onClose={() => setActiveTab('showcase')}
              onProcessingChange={setIsProcessing}
            />
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <HistoryDrawer
          sessions={sessions}
          onSelectSession={(session) => {
            setCurrentScan(session);
            setActiveTab('camera');
          }}
          onDeleteSession={handleDeleteSession}
          onClose={() => setActiveTab('camera')}
        />
      )}

      {/* Embedded Modals / Technical Overlays */}
      <AnimatePresence>
        {activeModal === 'architecture' && (
          <ArchitectureModal
            onClose={() => setActiveModal(null)}
            onOpenCode={() => {
              setActiveModal('code');
            }}
          />
        )}

        {activeModal === 'code' && (
          <FlutterCodeViewerModal
            onClose={() => setActiveModal(null)}
            onLaunchLiveApp={() => {
              setActiveModal(null);
              setCurrentScan(null);
              setActiveTab('camera');
            }}
          />
        )}

        {activeModal === 'demo' && (
          <DemoTourModal
            onClose={() => setActiveModal(null)}
            onLaunchLiveCamera={() => {
              setActiveModal(null);
              setCurrentScan(null);
              setActiveTab('camera');
            }}
          />
        )}
      </AnimatePresence>
    </PhoneContainer>
  );
}
