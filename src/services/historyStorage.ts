import { ScanResult } from '../types';
import { SAMPLE_SCENES } from '../data/mockInferenceData';

const STORAGE_KEY = 'looklens_sqlite_sessions_v1';

export function getStoredSessions(): ScanResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with sample initial records
      const initial = SAMPLE_SCENES.map(s => s.presetResult);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load sessions from storage', e);
    return SAMPLE_SCENES.map(s => s.presetResult);
  }
}

export function saveSession(result: ScanResult): ScanResult[] {
  try {
    const existing = getStoredSessions();
    const filtered = existing.filter(item => item.id !== result.id);
    const updated = [result, ...filtered];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save session', e);
    return getStoredSessions();
  }
}

export function deleteSession(id: string): ScanResult[] {
  try {
    const existing = getStoredSessions();
    const updated = existing.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete session', e);
    return getStoredSessions();
  }
}

export function appendFollowUp(sessionId: string, sender: 'user' | 'ai', message: string): ScanResult | null {
  try {
    const existing = getStoredSessions();
    const itemIndex = existing.findIndex(s => s.id === sessionId);
    if (itemIndex === -1) return null;

    const item = existing[itemIndex];
    const followUps = item.followUps || [];
    followUps.push({
      sender,
      message,
      timestamp: Date.now()
    });

    item.followUps = followUps;
    existing[itemIndex] = item;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    return item;
  } catch (e) {
    console.error('Failed to append follow up', e);
    return null;
  }
}
