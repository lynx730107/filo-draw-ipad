// Persistenza locale offline-first su IndexedDB (senza limite 5 MB per le foto del Diario)
const DB_NAME = 'filodraw_ipad_db';
const DB_VERSION = 1;
const STORES = {
  CUSTOM_LESSONS: 'customLessons',
  JOURNAL: 'journalEntries',
  META: 'meta'
};

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB non supportato'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORES.CUSTOM_LESSONS)) {
        db.createObjectStore(STORES.CUSTOM_LESSONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.JOURNAL)) {
        db.createObjectStore(STORES.JOURNAL, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Errore apertura IndexedDB'));
  });
  return dbPromise;
}

function txRequest(storeName, mode, operation) {
  return openDB().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    let result;
    try {
      const req = operation(store);
      if (req) {
        req.onsuccess = () => { result = req.result; };
      }
    } catch (err) {
      reject(err);
      return;
    }
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error || new Error('Errore transazione IndexedDB'));
    tx.onabort = () => reject(tx.error || new Error('Transazione annullata'));
  }));
}

export async function loadAllData() {
  try {
    const [customLessons, journalEntries, completedRec] = await Promise.all([
      txRequest(STORES.CUSTOM_LESSONS, 'readonly', (s) => s.getAll()),
      txRequest(STORES.JOURNAL, 'readonly', (s) => s.getAll()),
      txRequest(STORES.META, 'readonly', (s) => s.get('completedIds'))
    ]);

    // Ordina il diario dal più recente al più vecchio
    const sortedJournal = (journalEntries || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const sortedLessons = (customLessons || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    return {
      customLessons: sortedLessons,
      journalEntries: sortedJournal,
      completedIds: Array.isArray(completedRec?.value) ? completedRec.value : []
    };
  } catch (err) {
    console.error('Errore lettura IndexedDB:', err);
    return { customLessons: [], journalEntries: [], completedIds: [] };
  }
}

export async function saveCustomLesson(lesson) {
  await txRequest(STORES.CUSTOM_LESSONS, 'readwrite', (s) => s.put(lesson));
}

export async function deleteCustomLesson(id) {
  await txRequest(STORES.CUSTOM_LESSONS, 'readwrite', (s) => s.delete(id));
}

export async function saveJournalEntry(entry) {
  await txRequest(STORES.JOURNAL, 'readwrite', (s) => s.put(entry));
}

export async function deleteJournalEntry(id) {
  await txRequest(STORES.JOURNAL, 'readwrite', (s) => s.delete(id));
}

export async function saveCompletedIds(ids) {
  await txRequest(STORES.META, 'readwrite', (s) => s.put({ key: 'completedIds', value: ids }));
}
