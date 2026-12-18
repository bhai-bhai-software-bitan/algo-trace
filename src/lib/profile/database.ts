export interface StoredProfile<T> {
  profile: T;
  revision: number;
}

export function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('algotrace', 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains('profiles')) request.result.createObjectStore('profiles');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function readRecord<T>(key: 'active' | 'backup'): Promise<StoredProfile<T> | null> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = database.transaction('profiles', 'readonly');
    const get = tx.objectStore('profiles').get(key);
    get.onsuccess = () => {
      database.close();
      resolve((get.result as StoredProfile<T> | undefined) ?? null);
    };
    get.onerror = () => {
      database.close();
      reject(get.error);
    };
  });
}

export async function swapRecords<T>(active: StoredProfile<T>, backup: StoredProfile<T> | null): Promise<void> {
  const database = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = database.transaction('profiles', 'readwrite');
    const store = tx.objectStore('profiles');
    if (backup) store.put(backup, 'backup');
    store.put(active, 'active');
    tx.oncomplete = () => {
      database.close();
      resolve();
    };
    tx.onerror = () => {
      database.close();
      reject(tx.error);
    };
    tx.onabort = () => {
      database.close();
      reject(tx.error ?? new Error('The save transaction was aborted.'));
    };
  });
}
