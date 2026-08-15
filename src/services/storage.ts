import { AyahAnalysisResult, SavedAyah, SavedWord, StudyHistoryItem, StudyNote, UserPreferences } from '../types';

const STORAGE_KEYS = {
  SAVED_WORDS: 'quran_study_saved_words',
  SAVED_AYAHS: 'quran_study_saved_ayahs',
  NOTES: 'quran_study_notes',
  HISTORY: 'quran_study_history',
  PREFERENCES: 'quran_study_prefs',
  CACHE_PREFIX: 'quran_study_cache_',
};

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'light',
  arabicFontSize: 32,
  bengaliFontSize: 16,
  lineHeight: 2.2,
  arabicFontFamily: 'Amiri',
  readingMode: false,
  autoPlayAudio: false,
};

// Helper for safe localStorage access
function getItem<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving ${key} to storage:`, e);
  }
}

export const StorageService = {
  // Preferences
  getPreferences(): UserPreferences {
    return getItem<UserPreferences>(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES);
  },

  savePreferences(prefs: UserPreferences): void {
    setItem(STORAGE_KEYS.PREFERENCES, prefs);
  },

  // Saved Words
  getSavedWords(): SavedWord[] {
    return getItem<SavedWord[]>(STORAGE_KEYS.SAVED_WORDS, []);
  },

  saveWord(word: Omit<SavedWord, 'id' | 'created_at'>): SavedWord {
    const words = this.getSavedWords();
    const existingIndex = words.findIndex((w) => w.word === word.word && w.surah_number === word.surah_number && w.ayah_number === word.ayah_number);

    const newWord: SavedWord = {
      ...word,
      id: `word_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      created_at: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      words[existingIndex] = { ...words[existingIndex], ...word };
    } else {
      words.unshift(newWord);
    }

    setItem(STORAGE_KEYS.SAVED_WORDS, words);
    return newWord;
  },

  removeSavedWord(id: string): void {
    const words = this.getSavedWords().filter((w) => w.id !== id);
    setItem(STORAGE_KEYS.SAVED_WORDS, words);
  },

  isWordSaved(wordText: string, surah_number?: number, ayah_number?: number): boolean {
    const words = this.getSavedWords();
    return words.some(
      (w) => w.word === wordText && (surah_number === undefined || w.surah_number === surah_number)
    );
  },

  // Saved Ayahs
  getSavedAyahs(): SavedAyah[] {
    return getItem<SavedAyah[]>(STORAGE_KEYS.SAVED_AYAHS, []);
  },

  saveAyah(ayah: Omit<SavedAyah, 'id' | 'created_at'>): SavedAyah {
    const ayahs = this.getSavedAyahs();
    const existingIndex = ayahs.findIndex(
      (a) => a.arabic_text === ayah.arabic_text || (a.surah_number === ayah.surah_number && a.ayah_number === ayah.ayah_number && ayah.surah_number !== undefined)
    );

    const newAyah: SavedAyah = {
      ...ayah,
      id: `ayah_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      created_at: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      ayahs[existingIndex] = { ...ayahs[existingIndex], ...ayah };
    } else {
      ayahs.unshift(newAyah);
    }

    setItem(STORAGE_KEYS.SAVED_AYAHS, ayahs);
    return newAyah;
  },

  removeSavedAyah(id: string): void {
    const ayahs = this.getSavedAyahs().filter((a) => a.id !== id);
    setItem(STORAGE_KEYS.SAVED_AYAHS, ayahs);
  },

  isAyahSaved(arabicText: string, surah_number?: number, ayah_number?: number): boolean {
    const ayahs = this.getSavedAyahs();
    return ayahs.some(
      (a) => a.arabic_text === arabicText || (surah_number !== undefined && a.surah_number === surah_number && a.ayah_number === ayah_number)
    );
  },

  // Study Notes
  getNotes(): StudyNote[] {
    return getItem<StudyNote[]>(STORAGE_KEYS.NOTES, []);
  },

  saveNote(note: Omit<StudyNote, 'id' | 'created_at' | 'updated_at'> & { id?: string }): StudyNote {
    const notes = this.getNotes();
    const now = new Date().toISOString();

    if (note.id) {
      const idx = notes.findIndex((n) => n.id === note.id);
      if (idx >= 0) {
        const updated: StudyNote = {
          ...notes[idx],
          ...note,
          updated_at: now,
        };
        notes[idx] = updated;
        setItem(STORAGE_KEYS.NOTES, notes);
        return updated;
      }
    }

    const created: StudyNote = {
      ...note,
      id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      created_at: now,
      updated_at: now,
    };
    notes.unshift(created);
    setItem(STORAGE_KEYS.NOTES, notes);
    return created;
  },

  deleteNote(id: string): void {
    const notes = this.getNotes().filter((n) => n.id !== id);
    setItem(STORAGE_KEYS.NOTES, notes);
  },

  // Study History
  getHistory(): StudyHistoryItem[] {
    return getItem<StudyHistoryItem[]>(STORAGE_KEYS.HISTORY, []);
  },

  addHistory(item: Omit<StudyHistoryItem, 'id' | 'timestamp'>): void {
    const history = this.getHistory();
    // Prevent immediate duplicates
    const filtered = history.filter((h) => h.preview_ar !== item.preview_ar).slice(0, 30);
    const newEntry: StudyHistoryItem = {
      ...item,
      id: `hist_${Date.now()}`,
      timestamp: Date.now(),
    };
    filtered.unshift(newEntry);
    setItem(STORAGE_KEYS.HISTORY, filtered);
  },

  clearHistory(): void {
    setItem(STORAGE_KEYS.HISTORY, []);
  },

  // Cache for analyzed verses
  getCachedAnalysis(text: string): AyahAnalysisResult | null {
    try {
      const key = STORAGE_KEYS.CACHE_PREFIX + encodeURIComponent(text.trim().substring(0, 40));
      const raw = sessionStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore
    }
    return null;
  },

  setCachedAnalysis(text: string, data: AyahAnalysisResult): void {
    try {
      const key = STORAGE_KEYS.CACHE_PREFIX + encodeURIComponent(text.trim().substring(0, 40));
      sessionStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      // ignore
    }
  },

  // Backup & Restore
  exportAllData(): string {
    const data = {
      savedWords: this.getSavedWords(),
      savedAyahs: this.getSavedAyahs(),
      notes: this.getNotes(),
      history: this.getHistory(),
      preferences: this.getPreferences(),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  },

  importData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data.savedWords) setItem(STORAGE_KEYS.SAVED_WORDS, data.savedWords);
      if (data.savedAyahs) setItem(STORAGE_KEYS.SAVED_AYAHS, data.savedAyahs);
      if (data.notes) setItem(STORAGE_KEYS.NOTES, data.notes);
      if (data.history) setItem(STORAGE_KEYS.HISTORY, data.history);
      if (data.preferences) setItem(STORAGE_KEYS.PREFERENCES, data.preferences);
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  },
};
