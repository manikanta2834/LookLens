import React, { useState, useEffect, useRef } from 'react';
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

interface NavigationState {
  isSentinel?: boolean;
  tab: 'showcase' | 'camera' | 'history';
  scanId: string | null;
  modal: 'architecture' | 'code' | 'demo' | null;
  depth: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'showcase' | 'camera' | 'history' | 'architecture' | 'code'>('camera');
  const [currentScan, setCurrentScan] = useState<ScanResult | null>(null);
  const [sessions, setSessions] = useState<ScanResult[]>([]);
  const [activeModal, setActiveModal] = useState<'architecture' | 'code' | 'demo' | null>(null);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(true);
  const [savedScanIds, setSavedScanIds] = useState<Set<string>>(new Set());
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showExitToast, setShowExitToast] = useState<boolean>(false);

  const scansCacheRef = useRef<Map<string, ScanResult>>(new Map());
  const sessionsRef = useRef<ScanResult[]>([]);
  const currentDepthRef = useRef<number>(1);
  const isPopstateNavigationRef = useRef<boolean>(false);
  const lastExitPressTimeRef = useRef<number>(0);
  const exitToastTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Push new state to HTML5 browser history stack
  const pushNavState = (
    tab: 'showcase' | 'camera' | 'history',
    scanId: string | null,
    modal: 'architecture' | 'code' | 'demo' | null
  ) => {
    if (isPopstateNavigationRef.current) return;
    currentDepthRef.current += 1;
    const navState: NavigationState = {
      tab,
      scanId,
      modal,
      depth: currentDepthRef.current,
    };
    window.history.pushState(navState, '');
  };

  // Synchronized in-app Back navigation handler
  const handleBack = () => {
    if (currentDepthRef.current > 1) {
      window.history.back();
    } else {
      // Fallback if directly at root
      if (activeModal) {
        setActiveModal(null);
      } else if (currentScan) {
        setCurrentScan(null);
      } else if (activeTab !== 'camera') {
        setActiveTab('camera');
      }
    }
  };

  // Initialize and bind mobile hardware/gesture back button listener
  useEffect(() => {
    const loaded = getStoredSessions();
    setSessions(loaded);
    sessionsRef.current = loaded;
    setSavedScanIds(new Set(loaded.map(s => s.id)));
    loaded.forEach(s => scansCacheRef.current.set(s.id, s));

    // Sentinel at depth 0 to catch back press at root
    window.history.replaceState({ isSentinel: true, depth: 0 } as NavigationState, '');
    // Active root screen at depth 1
    window.history.pushState(
      { tab: 'camera', scanId: null, modal: null, depth: 1 } as NavigationState,
      ''
    );
    currentDepthRef.current = 1;

    const handlePopState = (e: PopStateEvent) => {
      const state = e.state as NavigationState | null;

      // When backing into the sentinel (root level pressed back on phone)
      if (!state || state.isSentinel || state.depth === 0) {
        const now = Date.now();
        if (lastExitPressTimeRef.current && (now - lastExitPressTimeRef.current < 2500)) {
          // Double back tap: allow default browser exit/close
          window.history.back();
          return;
        }

        // First back tap at root: warn user with mobile toast & prevent closing
        lastExitPressTimeRef.current = now;
        setShowExitToast(true);
        if (exitToastTimerRef.current) clearTimeout(exitToastTimerRef.current);
        exitToastTimerRef.current = setTimeout(() => {
          setShowExitToast(false);
          lastExitPressTimeRef.current = 0;
        }, 2500);

        // Re-push root state to prevent exiting on single back
        window.history.pushState(
          { tab: 'camera', scanId: null, modal: null, depth: 1 } as NavigationState,
          ''
        );
        currentDepthRef.current = 1;
        setActiveModal(null);
        setCurrentScan(null);
        setActiveTab('camera');
        return;
      }

      // Normal navigation back within app
      isPopstateNavigationRef.current = true;
      currentDepthRef.current = state.depth;

      try {
        // Dismiss modals if state has modal: null
        setActiveModal(state.modal || null);

        // Update active tab
        setActiveTab(state.tab || 'camera');

        // Restore or clear scan result view
        if (state.scanId) {
          const cached = scansCacheRef.current.get(state.scanId);
          if (cached) {
            setCurrentScan(cached);
          } else {
            const foundInSessions = sessionsRef.current.find(s => s.id === state.scanId);
            if (foundInSessions) {
              scansCacheRef.current.set(foundInSessions.id, foundInSessions);
              setCurrentScan(foundInSessions);
            } else {
              setCurrentScan(null);
            }
          }
        } else {
          setCurrentScan(null);
        }
      } finally {
        isPopstateNavigationRef.current = false;
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (exitToastTimerRef.current) clearTimeout(exitToastTimerRef.current);
    };
  }, []);

  const handleScanComplete = (result: ScanResult) => {
    scansCacheRef.current.set(result.id, result);
    setCurrentScan(result);
    // Auto-persist to SQLite store
    const updated = saveSession(result);
    setSessions(updated);
    sessionsRef.current = updated;
    setSavedScanIds(prev => new Set([...prev, result.id]));
    setActiveTab('camera');
    pushNavState('camera', result.id, null);
  };

  const handleSaveToHistory = (result: ScanResult) => {
    scansCacheRef.current.set(result.id, result);
    const updated = saveSession(result);
    setSessions(updated);
    sessionsRef.current = updated;
    setSavedScanIds(prev => new Set([...prev, result.id]));
  };

  const handleDeleteSession = (id: string) => {
    const updated = deleteSession(id);
    setSessions(updated);
    sessionsRef.current = updated;
    setSavedScanIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (currentScan?.id === id) {
      handleBack();
    }
  };

  const handleSendFollowUp = async (sessionId: string, question: string) => {
    // 1. Add user query
    appendFollowUp(sessionId, 'user', question);
    const refreshed = getStoredSessions();
    setSessions(refreshed);
    sessionsRef.current = refreshed;
    if (currentScan?.id === sessionId) {
      setCurrentScan(prev => {
        if (!prev) return null;
        const updated = {
          ...prev,
          followUps: [...(prev.followUps || []), { sender: 'user' as const, message: question, timestamp: Date.now() }]
        };
        scansCacheRef.current.set(sessionId, updated);
        return updated;
      });
    }

    // 2. Generate on-device response
    if (currentScan) {
      const reply = await askFollowUpQuestion(question, currentScan);
      const updated = appendFollowUp(sessionId, 'ai', reply);
      if (updated) {
        const latest = getStoredSessions();
        setSessions(latest);
        sessionsRef.current = latest;
        if (currentScan?.id === sessionId) {
          scansCacheRef.current.set(sessionId, updated);
          setCurrentScan({ ...updated });
        }
      }
    }
  };

  const handleSelectTab = (tab: 'showcase' | 'camera' | 'history' | 'architecture' | 'code') => {
    if (tab === 'architecture') {
      setActiveModal('architecture');
      pushNavState(activeTab === 'architecture' || activeTab === 'code' ? 'camera' : activeTab, currentScan?.id ?? null, 'architecture');
    } else if (tab === 'code') {
      setActiveModal('code');
      pushNavState(activeTab === 'architecture' || activeTab === 'code' ? 'camera' : activeTab, currentScan?.id ?? null, 'code');
    } else if (tab === 'camera') {
      if (currentScan) {
        handleBack();
      } else if (activeTab !== 'camera') {
        setActiveTab('camera');
        pushNavState('camera', null, null);
      }
    } else if (tab === 'history') {
      if (activeTab !== 'history') {
        setActiveTab('history');
        pushNavState('history', null, null);
      }
    } else if (tab === 'showcase') {
      if (activeTab !== 'showcase') {
        setActiveTab('showcase');
        pushNavState('showcase', null, null);
      }
    }
  };

  return (
    <PhoneContainer
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      isProcessing={isProcessing}
      historyCount={sessions.length}
      showExitToast={showExitToast}
    >
      {/* Screen Routing */}
      {activeTab === 'showcase' && (
        <HeroShowcase
          onLaunchCamera={() => {
            setCurrentScan(null);
            setActiveTab('camera');
            pushNavState('camera', null, null);
          }}
          onOpenArchitecture={() => {
            setActiveModal('architecture');
            pushNavState('showcase', null, 'architecture');
          }}
          onOpenDemo={() => {
            setActiveModal('demo');
            pushNavState('showcase', null, 'demo');
          }}
          onOpenFlutterCode={() => {
            setActiveModal('code');
            pushNavState('showcase', null, 'code');
          }}
        />
      )}

      {activeTab === 'camera' && (
        <div className="w-full h-full flex-1 min-h-0 flex flex-col overflow-hidden">
          {currentScan ? (
            <ResultScreen
              result={currentScan}
              onBackToCamera={handleBack}
              onSaveToHistory={handleSaveToHistory}
              onSendFollowUp={handleSendFollowUp}
              isSaved={savedScanIds.has(currentScan.id)}
            />
          ) : (
            <CameraViewfinder
              onScanComplete={handleScanComplete}
              onOpenHistory={() => {
                setActiveTab('history');
                pushNavState('history', null, null);
              }}
              isOfflineMode={isOfflineMode}
              onToggleOffline={() => setIsOfflineMode(!isOfflineMode)}
              onClose={() => {
                setActiveTab('showcase');
                pushNavState('showcase', null, null);
              }}
              onProcessingChange={setIsProcessing}
            />
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <HistoryDrawer
          sessions={sessions}
          onSelectSession={(session) => {
            scansCacheRef.current.set(session.id, session);
            setCurrentScan(session);
            setActiveTab('camera');
            pushNavState('camera', session.id, null);
          }}
          onDeleteSession={handleDeleteSession}
          onClose={handleBack}
        />
      )}

      {/* Embedded Modals / Technical Overlays */}
      <AnimatePresence>
        {activeModal === 'architecture' && (
          <ArchitectureModal
            onClose={handleBack}
            onOpenCode={() => {
              setActiveModal('code');
              window.history.replaceState(
                { tab: activeTab, scanId: currentScan?.id ?? null, modal: 'code', depth: currentDepthRef.current } as NavigationState,
                ''
              );
            }}
          />
        )}

        {activeModal === 'code' && (
          <FlutterCodeViewerModal
            onClose={handleBack}
            onLaunchLiveApp={() => {
              setActiveModal(null);
              setCurrentScan(null);
              setActiveTab('camera');
              pushNavState('camera', null, null);
            }}
          />
        )}

        {activeModal === 'demo' && (
          <DemoTourModal
            onClose={handleBack}
            onLaunchLiveCamera={() => {
              setActiveModal(null);
              setCurrentScan(null);
              setActiveTab('camera');
              pushNavState('camera', null, null);
            }}
          />
        )}
      </AnimatePresence>
    </PhoneContainer>
  );
}
