export interface SurahMeta {
  number: number;
  name_ar: string;
  name_en: string;
  name_bn: string;
  transliteration: string;
  meaning_bn: string;
  ayah_count: number;
  revelation_type: 'Makki' | 'Madani';
  revelation_order: number;
  juz: number;
}

export interface AyahItem {
  id: string; // e.g. "94:5"
  surah_number: number;
  ayah_number: number;
  arabic_text: string;
  translation_bn: string;
  transliteration?: string;
  juz?: number;
  page?: number;
  ruku?: number;
}

export interface WordAnalysis {
  text: string;
  transliteration?: string;
  meaning_bn: string;
  meaning_en?: string;
  root?: string; // e.g. "ع س ر"
  word_type?: 'اسم' | 'فعل' | 'حرف' | string;
  sarf?: string; // e.g. "اسم مجرور بالكسرة / فعل مضارع مرفوع..."
  nahw?: string; // syntactic position in the sentence
  irab?: string; // grammatical case explanation in simple Bengali
  contextual_meaning?: string; // specific meaning in this verse
  simple_explanation?: string; // beginner-friendly Bengali explanation
  related_words?: string[]; // related Quranic terms with same root
  confidence?: 'high' | 'medium' | 'uncertain';
  caution_note?: string;
}

export interface AyahAnalysisResult {
  matched_surah?: {
    number: number;
    name_ar: string;
    name_bn: string;
    transliteration: string;
    revelation_type?: 'Makki' | 'Madani';
    ayah_count?: number;
  };
  matched_ayah_number?: number;
  juz?: number;
  page?: number;
  identification_confidence: 'exact' | 'partial' | 'unidentified';
  identification_message: string;
  arabic_text: string;
  translation_bn: string;
  summary_bn: string;
  words: WordAnalysis[];
  tafsir: {
    simple: string;
    detailed: string;
    source_name: string;
    is_verified_source: boolean;
    important_points: string[];
    lessons: string[];
  };
  exam_mode: {
    summary: string;
    key_message: string;
    important_words: Array<{
      word: string;
      meaning_bn: string;
      grammar_note?: string;
    }>;
    key_lessons: string[];
    exam_revision_points: string[];
    practice_questions: Array<{
      question: string;
      type: string;
      model_answer_points?: string[];
    }>;
  };
}

export interface SavedWord {
  id: string;
  word: string;
  meaning_bn: string;
  meaning_en?: string;
  root?: string;
  word_type?: string;
  sarf?: string;
  nahw?: string;
  irab?: string;
  surah_number?: number;
  ayah_number?: number;
  surah_name?: string;
  context_verse_ar?: string;
  personal_note?: string;
  created_at: string;
}

export interface SavedAyah {
  id: string;
  surah_number?: number;
  ayah_number?: number;
  surah_name?: string;
  arabic_text: string;
  translation_bn: string;
  personal_note?: string;
  tags: string[];
  created_at: string;
}

export interface StudyNote {
  id: string;
  title: string;
  content: string;
  surah_number?: number;
  ayah_number?: number;
  surah_name?: string;
  word?: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface StudyHistoryItem {
  id: string;
  timestamp: number;
  surah_number?: number;
  ayah_number?: number;
  surah_name?: string;
  preview_ar: string;
  preview_bn: string;
  words_count?: number;
}

export type StudyTab = 'study' | 'quran' | 'saved-words' | 'saved-ayahs' | 'notes' | 'history' | 'exam-prep';

export type TafsirTab = 'overview' | 'tafsir' | 'points' | 'lessons' | 'exam';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'sepia';
  arabicFontSize: number; // 24 to 48px
  bengaliFontSize: number; // 14 to 24px
  lineHeight: number; // 1.5 to 2.8
  arabicFontFamily: 'Amiri' | 'Scheherazade New' | 'Noto Naskh Arabic';
  readingMode: boolean;
  autoPlayAudio: boolean;
}
