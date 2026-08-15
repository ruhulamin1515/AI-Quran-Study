import { AyahAnalysisResult, SurahMeta, WordAnalysis } from '../types';

export const ApiService = {
  async analyzeAyah(text: string, surah_number?: number, ayah_number?: number): Promise<AyahAnalysisResult> {
    const res = await fetch('/api/analyze-ayah', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, surah_number, ayah_number }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'আয়াতটি বিশ্লেষণ করতে ব্যর্থ হয়েছে।');
    }

    return res.json();
  },

  async analyzeWord(word: string, ayah_text?: string, surah_number?: number, ayah_number?: number): Promise<WordAnalysis> {
    const res = await fetch('/api/analyze-word', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word, ayah_text, surah_number, ayah_number }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'শব্দটি বিশ্লেষণ করতে ব্যর্থ হয়েছে।');
    }

    return res.json();
  },

  async getSurahs(): Promise<SurahMeta[]> {
    const res = await fetch('/api/quran/surahs');
    if (!res.ok) {
      throw new Error('সুরার তালিকা আনতে ব্যর্থ হয়েছে।');
    }
    return res.json();
  },

  async getSurahDetails(id: number): Promise<{ surah: SurahMeta; ayahs: any[] }> {
    const res = await fetch(`/api/quran/surah/${id}`);
    if (!res.ok) {
      throw new Error('সুরার বিস্তারিত আনতে ব্যর্থ হয়েছে।');
    }
    return res.json();
  },
};
