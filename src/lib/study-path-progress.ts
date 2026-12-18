const STORAGE_KEY = 'algotrace.study-path.v1';
export const STUDY_PATH_CHANGE_EVENT = 'algotrace-study-path';

type ProgressStore = Record<string, boolean>;

function readStore(): ProgressStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressStore;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(store: ProgressStore) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event(STUDY_PATH_CHANGE_EVENT));
  } catch {
    // Ignore quota errors; checkmarks are best-effort.
  }
}

export function getStudyPathSnapshot(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function getStudyPathServerSnapshot(): string {
  return '';
}

export function subscribeStudyPath(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(STUDY_PATH_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(STUDY_PATH_CHANGE_EVENT, onStoreChange);
  };
}

export function parseDoneDays(snapshot: string): Set<number> {
  if (!snapshot) return new Set();
  try {
    const parsed = JSON.parse(snapshot) as ProgressStore;
    if (!parsed || typeof parsed !== 'object') return new Set();
    return new Set(
      Object.entries(parsed)
        .filter(([, done]) => done)
        .map(([day]) => Number(day))
        .filter((day) => Number.isFinite(day)),
    );
  } catch {
    return new Set();
  }
}

export function isStudyDayDone(day: number): boolean {
  return Boolean(readStore()[String(day)]);
}

export function setStudyDayDone(day: number, done: boolean) {
  const store = readStore();
  if (done) store[String(day)] = true;
  else delete store[String(day)];
  writeStore(store);
}
