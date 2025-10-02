// Simple token store with in-memory cache and localStorage persistence
// Key: rf_token
let memoryToken: string | null | undefined;
const STORAGE_KEY = 'rf_token';

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

export const tokenStore = {
  get(): string | null {
    if (memoryToken !== undefined) return memoryToken ?? null;
    if (!isBrowser()) {
      memoryToken = null;
      return null;
    }
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      memoryToken = v;
      return v;
    } catch {
      memoryToken = null;
      return null;
    }
  },
  set(token: string): void {
    memoryToken = token;
    if (!isBrowser()) return;
    try {
      localStorage.setItem(STORAGE_KEY, token);
    } catch {
      // ignore
    }
  },
  clear(): void {
    memoryToken = null;
    if (!isBrowser()) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  },
};
