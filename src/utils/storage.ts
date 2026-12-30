import { ChilledBall, TastingLog } from '../types';
import { createStarterFridgeBalls, createStarterTastingLogs } from '../data/recipes';

const STORAGE_KEYS = {
  fridge: 'oatball_salon_v5_fridge',
  logs: 'oatball_salon_v5_logs',
};

export function loadFridgeBalls(): ChilledBall[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.fridge);
    if (!raw) {
      const initial = createStarterFridgeBalls();
      localStorage.setItem(STORAGE_KEYS.fridge, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : createStarterFridgeBalls();
  } catch {
    return createStarterFridgeBalls();
  }
}

export function saveFridgeBalls(items: ChilledBall[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.fridge, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTastingLogs(): TastingLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.logs);
    if (!raw) {
      const initial = createStarterTastingLogs();
      localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : createStarterTastingLogs();
  } catch {
    return createStarterTastingLogs();
  }
}

export function saveTastingLogs(items: TastingLog[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}
