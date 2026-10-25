// Robust client-side file handoff utility supporting large files and multiple files
// Uses IndexedDB with sessionStorage fallback to prevent browser quota errors.

const DB_NAME = 'imglingo_handoff_db';
const STORE_NAME = 'handoff_files';
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      return reject(new Error('IndexedDB not supported'));
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });
}

export async function storeHandoffFiles(files: File[]): Promise<void> {
  if (!files || files.length === 0) return;

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      // Store array of File objects under 'pending_files'
      store.put(files, 'pending_files');
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    sessionStorage.setItem('imglingo_has_idb_handoff', '1');
  } catch (err) {
    console.warn('IndexedDB save failed, falling back to sessionStorage', err);
    // Fallback: store first file as dataUrl if possible
    if (files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          sessionStorage.setItem('imglingo_handoff_image', reader.result as string);
        } catch (e) {
          console.error('Session storage quota exceeded', e);
        }
      };
      reader.readAsDataURL(files[0]);
    }
  }
}

export async function consumeHandoffFiles(): Promise<File[]> {
  if (typeof window === 'undefined') return [];

  // 1. Try IndexedDB if flagged
  if (sessionStorage.getItem('imglingo_has_idb_handoff') === '1') {
    sessionStorage.removeItem('imglingo_has_idb_handoff');
    try {
      const db = await openDB();
      const files = await new Promise<File[]>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get('pending_files');
        req.onsuccess = () => {
          store.delete('pending_files');
          resolve(req.result || []);
        };
        req.onerror = () => reject(req.error);
      });
      if (files && files.length > 0) {
        return files;
      }
    } catch (err) {
      console.warn('IndexedDB read failed:', err);
    }
  }

  // 2. Fallback to legacy or in-page sessionStorage handoff
  const fallback = sessionStorage.getItem('imglingo_handoff_image');
  if (fallback) {
    sessionStorage.removeItem('imglingo_handoff_image');
    try {
      const res = await fetch(fallback);
      const blob = await res.blob();
      const file = new File([blob], 'dropped-image.png', { type: blob.type || 'image/png' });
      return [file];
    } catch (err) {
      console.error('Failed to convert fallback handoff:', err);
    }
  }

  return [];
}
