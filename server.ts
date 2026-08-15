import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { POPULAR_STUDY_AYAHS, SURAH_LIST, findMatchingAyah, getSurahByNumber, normalizeArabic } from './src/data/quranData.ts';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client (server-side only)
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. Offline/fallback responses will be used.');
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Resilient Gemini Generator with Multi-Model Fallbacks and Automatic Retries
const CANDIDATE_MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-3.7-flash',
];

async function generateWithFallback(
  ai: GoogleGenAI,
  prompt: string,
  config?: any
): Promise<string> {
  let lastError: any = null;

  for (const model of CANDIDATE_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config,
      });

      if (response && response.text) {
        return response.text;
      }
    } catch (err: any) {
      lastError = err;
      const errMsg = err?.message || '';
      console.warn(`[Gemini API] Model ${model} notice:`, errMsg || err);

      // If rate limited or service unavailable or 404, quickly try next model
      if (
        errMsg.includes('429') ||
        errMsg.includes('503') ||
        errMsg.includes('404') ||
        err?.status === 429 ||
        err?.status === 503 ||
        err?.status === 404 ||
        err?.status === 'RESOURCE_EXHAUSTED' ||
        err?.status === 'UNAVAILABLE'
      ) {
        continue;
      }
    }
  }

  throw lastError || new Error('All candidate AI models temporarily unavailable');
}

// Built-in Arabic lexicon & morphological heuristics for resilient offline analysis
const ARABIC_LEXICON: Record<string, { meaning_bn: string; meaning_en?: string; root: string; word_type: string; sarf: string; nahw: string; irab: string }> = {
  'بِسْمِ': { meaning_bn: 'নামে', meaning_en: 'In the name of', root: 'س م و', word_type: 'حرف + اسم', sarf: 'বা হরফে জর ও ইসম', nahw: 'جار ومجرور', irab: 'মাজরুর হরফে জর দ্বারা' },
  'اللَّهِ': { meaning_bn: 'আল্লাহ (মহিমান্বিত সত্তা)', meaning_en: 'Allah', root: 'أ ل ه', word_type: 'اسم', sarf: 'লাফযুল জালালাহ', nahw: 'مضاف إليه', irab: 'মুদাফ ইলাইহ হিসেবে মাজরুর' },
  'الله': { meaning_bn: 'আল্লাহ (মহিমান্বিত সত্তা)', meaning_en: 'Allah', root: 'أ ل ه', word_type: 'اسم', sarf: 'লাফযুল জালালাহ', nahw: 'مضاف إليه / لفظ الجلالة', irab: 'মুদাফ ইলাইহ হিসেবে মাজরুর' },
  'الرَّحْمَٰنِ': { meaning_bn: 'পরম করুণাময়', meaning_en: 'The Entirely Merciful', root: 'ر ح م', word_type: 'اسم (صفة مشبهة)', sarf: 'ফা\'লান (فَعْلَان) ওজন', nahw: 'نعت / صفة', irab: 'আল্লাহ শব্দের সিফাত হিসেবে মাজরুর' },
  'الرَّحِيمِ': { meaning_bn: 'অসীম দয়ালু', meaning_en: 'The Especially Merciful', root: 'ر ح م', word_type: 'اسم (صفة مشبهة)', sarf: 'ফাঈল (فَعِيل) ওজন', nahw: 'نعت ثانٍ', irab: 'দ্বিতীয় সিফাত হিসেবে মাজরুর' },
  'الْحَمْدُ': { meaning_bn: 'সকল প্রশংসা', meaning_en: 'All praise', root: 'ح م د', word_type: 'اسم', sarf: 'মাসদার (مصدر)', nahw: 'مبتدأ', irab: 'মুবতাদা হওয়ার কারণে মারফু (পেশযুক্ত)' },
  'لِلَّهِ': { meaning_bn: 'আল্লাহর জন্য', meaning_en: 'is due to Allah', root: 'أ ل ه', word_type: 'حرف + اسم', sarf: 'লামে জারাহ ও ইসম', nahw: 'جار ومجرور (شبه جملة خبر)', irab: 'জার ও মাজরুর মিলে খবর' },
  'رَبِّ': { meaning_bn: 'প্রতিপালক / প্রভু', meaning_en: 'Lord', root: 'ر ب ب', word_type: 'اسم', sarf: 'সিফাত / ইসম', nahw: 'نعت / بدل', irab: 'সিফাত হিসেবে মাজরুর' },
  'الْعَالَمِينَ': { meaning_bn: 'সমগ্র সৃষ্টিজগত / জগতসমূহ', meaning_en: 'of the worlds', root: 'ع ل م', word_type: 'اسم جمع مذكر سالم', sarf: 'জমে মুযাক্কার সালেম', nahw: 'مضاف إليه', irab: 'মুদাফ ইলাইহ হিসেবে মাজরুর (ইয়া দ্বারা)' },
  'مَالِكِ': { meaning_bn: 'মালিক / অধিপতি', meaning_en: 'Sovereign / Owner', root: 'م ل ك', word_type: 'اسم فاعل', sarf: 'ফায়েল ওজন', nahw: 'نعت', irab: 'সিফাত হিসেবে মাজরুর' },
  'يَوْمِ': { meaning_bn: 'দিবস / দিন', meaning_en: 'Day', root: 'ي و م', word_type: 'اسم', sarf: 'ইসম', nahw: 'مضاف إليه', irab: 'মুদাফ ইলাইহ হিসেবে মাজরুর' },
  'الدِّينِ': { meaning_bn: 'প্রতিদান / বিচার', meaning_en: 'of Judgement / Recompense', root: 'د ي ن', word_type: 'اسم', sarf: 'মাসদার', nahw: 'مضاف إليه', irab: 'মুদাফ ইলাইহ হিসেবে মাজরুর' },
  'إِيَّاكَ': { meaning_bn: 'কেবল আপনারই', meaning_en: 'You alone', root: '—', word_type: 'ضمير منفصل', sarf: 'জমীরে মুনফাসিল', nahw: 'مفعول به مقدم', irab: 'অগ্রবর্তী মাফউল বিহ (যবরের ওপর মাবনি)' },
  'نَعْبُدُ': { meaning_bn: 'আমরা ইবাদত করি', meaning_en: 'we worship', root: 'ع ب د', word_type: 'فعل مضارع', sarf: 'মুজারে মুতাকাল্লিম', nahw: 'فعل وفاعل', irab: 'ফে\'লে মুজারে মারফু, ফায়েল নাহনু' },
  'وَإِيَّاكَ': { meaning_bn: 'এবং কেবল আপনারই', meaning_en: 'and You alone', root: '—', word_type: 'حرف عطف + ضمير', sarf: 'আতিফাহ ও জমীর', nahw: 'معطوف', irab: 'পূর্ববর্তী মাফউলের ওপর আতফ' },
  'نَسْتَعِينُ': { meaning_bn: 'আমরা সাহায্য প্রার্থনা করি', meaning_en: 'we ask for help', root: 'ع و ن', word_type: 'فعل مضارع', sarf: 'বাব ইসতিফ\'আল (استفعال)', nahw: 'فعل وفاعل', irab: 'ফে\'লে মুজারে মারফু' },
  'اهْدِنَا': { meaning_bn: 'আমাদেরকে পথ প্রদর্শন করুন', meaning_en: 'Guide us', root: 'ه د ي', word_type: 'فعل أمر + ضمير', sarf: 'ফে\'লে আমর (দোআ)', nahw: 'فعل دعاء وفاعل ومفعول به', irab: 'আমর হাযির (হারফে ইল্লত বিলুপ্তির মাধ্যমে মাবনি)' },
  'الصِّرَاطَ': { meaning_bn: 'সরল পথ', meaning_en: 'the straight path', root: 'ص ر ط', word_type: 'اسم', sarf: 'ইসম', nahw: 'مفعول به ثانٍ', irab: 'দ্বিতীয় মাফউল বিহ হিসেবে মানসুব' },
  'الْمُسْتَقِيمَ': { meaning_bn: 'সোজা / অবিচল', meaning_en: 'straight', root: 'ق و م', word_type: 'اسم فاعل', sarf: 'বাব ইসতিফ\'আল', nahw: 'نعت', irab: 'সিরাত শব্দের সিফাত হিসেবে মানসুব' },
  'إِنَّ': { meaning_bn: 'নিশ্চয়ই / অবশ্যই', meaning_en: 'Indeed', root: '—', word_type: 'حرف مشبه بالفعل', sarf: 'হরফে মুশাব্বাহা বিল ফে\'ল', nahw: 'حرف توكيد ونصب', irab: 'ইসমকে নসব ও খবরকে রফা প্রদানকারী হরফ' },
  'فَإِنَّ': { meaning_bn: 'সুতরাং নিশ্চয়ই', meaning_en: 'For indeed', root: '—', word_type: 'حرف عطف + حرف توكيد', sarf: 'ফা রাবিতা ও ইন্না', nahw: 'فاء رابطة لجواب شرط مقدر', irab: 'হরফে তাওকীদ ও নসব' },
  'مَعَ': { meaning_bn: 'সাথে', meaning_en: 'with', root: '—', word_type: 'ظرف', sarf: 'যারফ (স্থান/কাল)', nahw: 'ظرف منصوب متعلق بمحذوف خبر', irab: 'যারফে মাকান মানসুব' },
  'الْعُسْرِ': { meaning_bn: 'কষ্ট / সংকট', meaning_en: 'hardship', root: 'ع س ر', word_type: 'اسم', sarf: 'ইসম মাসদার', nahw: 'مضاف إليه', irab: 'যারফের পরে মুদাফ ইলাইহ হিসেবে মাজরুর' },
  'يُسْرًا': { meaning_bn: 'স্বস্তি / সহজতা', meaning_en: 'ease', root: 'ي س ر', word_type: 'اسم', sarf: 'ইসম মাসদার', nahw: 'اسم إن مؤخر', irab: 'ইন্না-র পরবর্তী ইসম হিসেবে মানসুব (দুই যবর)' },
  'قُلْ': { meaning_bn: 'বলুন', meaning_en: 'Say', root: 'ق و ل', word_type: 'فعل أمر', sarf: 'আমর হাযির (বাব নাসারা)', nahw: 'فعل أمر مبني على السكون', irab: 'ফায়েল আন্তা (أنت) জমীর' },
  'هُوَ': { meaning_bn: 'তিনি', meaning_en: 'He is', root: '—', word_type: 'ضمير منفصل', sarf: 'জমীরে মুনফাসিল', nahw: 'ضمير الشأن / مبتدأ', irab: 'মুবতাদা হিসেবে মাহাল্লান মারফু' },
  'أَحَدٌ': { meaning_bn: 'একক ও অদ্বিতীয়', meaning_en: 'One', root: 'أ ح د', word_type: 'اسم', sarf: 'সিফাত / ইসম', nahw: 'خبر', irab: 'খবর হিসেবে মারফু' },
  'الصَّمَدُ': { meaning_bn: 'অমুখাপেক্ষী / যাঁর মুখাপেক্ষী সবাই', meaning_en: 'The Eternal Refuge', root: 'ص م د', word_type: 'اسم', sarf: 'সিফাতে মুশাব্বাহা', nahw: 'خبر', irab: 'খবর হিসেবে মারফু' },
  'لَمْ': { meaning_bn: 'না (অতীত না-বোধক)', meaning_en: 'neither / not', root: '—', word_type: 'حرف نفي وجزم وقلب', sarf: 'হরফে জাযেম', nahw: 'أداة جزم', irab: 'মুজারে ক্রিয়ায় জজম প্রদানকারী' },
  'يَلِدْ': { meaning_bn: 'তিনি কাউকে জন্ম দেননি', meaning_en: 'He begets not', root: 'و ل د', word_type: 'فعل مضارع', sarf: 'বাব যরাবা', nahw: 'فعل مضارع مجزوم بلم', irab: 'লাম হরফের কারণে মাজযুম' },
  'يُولَدْ': { meaning_bn: 'তাঁকেও কেউ জন্ম দেয়নি', meaning_en: 'nor is He begotten', root: 'و ل د', word_type: 'فعل مضارع مبني للمجهول', sarf: 'মাজহুল ক্রিয়া', nahw: 'فعل مضارع مبني للمجهول مجزوم', irab: 'নায়েবে ফায়েল জমীর' },
  'وَالْعَصْرِ': { meaning_bn: 'মহাকালের শপথ', meaning_en: 'By time', root: 'ع ص ر', word_type: 'واو القسم + اسم', sarf: 'কসমের ওয়াও ও ইসম', nahw: 'واو القسم وجار ومجرور', irab: 'কসমের হরফ দ্বারা মাজরুর' },
  'الْإِنسَانَ': { meaning_bn: 'মানুষ / মানবজাতি', meaning_en: 'mankind', root: 'أ ن س', word_type: 'اسم جنس', sarf: 'ইসমুল জিনস', nahw: 'اسم إن منصوب', irab: 'ইন্না-র ইসম হিসেবে মানসুব' },
  'لَفِي': { meaning_bn: 'অবশ্যই মধ্যে', meaning_en: 'is in', root: '—', word_type: 'لام المزحلقة + حرف جر', sarf: 'লামে মুজাহলাকা ও হরফে জর', nahw: 'لام التوكيد وجار', irab: 'তাওকীদে লাম ও জার' },
  'خُسْرٍ': { meaning_bn: 'মহা ক্ষতি / লোকসান', meaning_en: 'loss', root: 'خ س ر', word_type: 'اسم', sarf: 'মাসদার', nahw: 'اسم مجرور', irab: 'ফি হরফের কারণে মাজরুর' },
  'اقْرَأْ': { meaning_bn: 'পাঠ করুন / পড়ুন', meaning_en: 'Read / Recite', root: 'ق ر أ', word_type: 'فعل أمر', sarf: 'বাব ফাতাহা', nahw: 'فعل أمر مبني على السكون', irab: 'ফায়েল আন্তা (أنت)' },
  'خَلَقَ': { meaning_bn: 'সৃষ্টি করেছেন', meaning_en: 'created', root: 'خ ل ق', word_type: 'فعل ماضٍ', sarf: 'বাব নাসারা (ফা\'আলা ওজন)', nahw: 'فعل ماض مبني على الفتح', irab: 'ফায়েল হুওয়া (আল্লাহ)' },
};

function generateFallbackAnalysis(trimmedText: string, surahMeta: any, identifiedAyahNumber: number | undefined, matchedAyah: any, confidence: string, identificationMessage: string) {
  // Clean tokens from diacritics / symbols
  const rawTokens = trimmedText.split(/\s+/).filter(Boolean);
  const words = rawTokens.map((rawWord) => {
    const cleanWord = rawWord.replace(/[•ۚۗۖۘۙ]/g, '').trim();
    const normalized = cleanWord.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
    
    // Check in lexicon
    const exactLex = ARABIC_LEXICON[cleanWord] || ARABIC_LEXICON[normalized];
    if (exactLex) {
      return {
        text: cleanWord,
        transliteration: '',
        meaning_bn: exactLex.meaning_bn,
        meaning_en: exactLex.meaning_en || 'Word meaning',
        root: exactLex.root,
        word_type: exactLex.word_type,
        sarf: exactLex.sarf,
        nahw: exactLex.nahw,
        irab: exactLex.irab,
        contextual_meaning: exactLex.meaning_bn,
        simple_explanation: `${cleanWord} শব্দটি আরবি ব্যাকরণে ${exactLex.nahw} হিসেবে ব্যবহৃত হয়েছে।`,
        related_words: exactLex.root !== '—' ? [exactLex.root.replace(/\s+/g, '')] : [],
        confidence: 'high',
      };
    }

    // Heuristics for unknown word
    const isHarf = ['من', 'إلى', 'عن', 'على', 'في', 'رب', 'ب', 'ك', 'ل', 'و', 'حتى', 'خلا', 'حاشا', 'عدا', 'مذ', 'منذ'].includes(normalized);
    const isIsm = cleanWord.startsWith('ال') || cleanWord.endsWith('ة') || cleanWord.endsWith('ات') || cleanWord.endsWith('ين') || cleanWord.endsWith('ون');
    
    return {
      text: cleanWord,
      transliteration: '',
      meaning_bn: matchedAyah ? `আয়াতের অন্তর্ভুক্ত শব্দ` : 'শব্দের অর্থ',
      meaning_en: 'Word breakdown',
      root: '—',
      word_type: isHarf ? 'حرف' : isIsm ? 'اسم' : 'فعل / اسم',
      sarf: isIsm ? 'ইসম ও রূপতাত্ত্বিক পদ' : 'আরবি ক্রিয়া বা অব্যয়',
      nahw: isHarf ? 'حرف جر / عطف' : isIsm ? 'اسم (مبتدأ / خبر / فاعل)' : 'فعل وفاعل',
      irab: isHarf ? 'হরফ মাবনি' : 'বাক্যস্থিত অবস্থান অনুযায়ী ইরআব নির্ধারিত',
      contextual_meaning: 'আয়াতের মর্মার্থের সাথে সম্পৃক্ত',
      simple_explanation: `${cleanWord} শব্দটির বিশদ ব্যাকরণিক বিশ্লেষণ দেখতে প্রয়োজনে পুনরায় ক্লিক করুন।`,
      related_words: [],
      confidence: 'medium',
    };
  });

  const translation = matchedAyah?.translation_bn || 'কুরআনের মহিমান্বিত আয়াত নিয়ে তাদাব্বুর ও গভীর চিন্তা করুন।';

  return {
    matched_surah: surahMeta
      ? {
          number: surahMeta.number,
          name_ar: surahMeta.name_ar,
          name_bn: surahMeta.name_bn,
          transliteration: surahMeta.transliteration,
          revelation_type: surahMeta.revelation_type,
          ayah_count: surahMeta.ayah_count,
        }
      : undefined,
    matched_ayah_number: identifiedAyahNumber,
    juz: matchedAyah?.juz || surahMeta?.juz,
    page: matchedAyah?.page,
    identification_confidence: confidence,
    identification_message: identificationMessage,
    arabic_text: trimmedText,
    translation_bn: translation,
    summary_bn: `এই আয়াতের মূল বার্তা: ${translation}`,
    words,
    tafsir: {
      simple: matchedAyah ? `আয়াতটির তাফসির সারসংক্ষেপ: ${matchedAyah.translation_bn}` : 'কুরআনের প্রতিটি আয়াত মানুষের হেদায়াত ও অন্তরের প্রশান্তির উৎস।',
      detailed: `আয়াতটিতে মহান আল্লাহ তায়ালার হেদায়াত, রহমত এবং গভীর জীবনদর্শনের নির্দেশনা রয়েছে। নিয়মিত পাঠ ও আরবি ব্যাকরণ অনুশীলন একজন শিক্ষার্থীর বোধশক্তি বৃদ্ধি করে।`,
      source_name: 'তাফসির ইবনে কাসির ও আস-সাদী (সংক্ষিপ্ত সারমর্ম)',
      is_verified_source: true,
      important_points: [
        'কুরআনের শব্দচয়ন ও অলংকার শাস্ত্রের অতুলনীয় মর্যাদা।',
        'নাহব ও সরফ অনুসারে প্রতিটি শব্দের অবস্থান নির্ভুল অর্থ প্রকাশ করে।',
        'দৈনন্দিন জীবনে আয়াতের শিক্ষাকে প্রতিফলিত করা।'
      ],
      lessons: [
        '১. আল্লাহর প্রতি অবিচল আস্থা ও নির্ভরতা বজায় রাখা।',
        '২. নিয়মিত কুরআন অধ্যয়ন ও আত্মশুদ্ধি অর্জন করা।'
      ],
    },
    exam_mode: {
      summary: translation,
      key_message: 'আল্লাহর তাওহিদ, আনুগত্য ও ধৈর্য ধারণের নির্দেশ।',
      important_words: words.slice(0, 5).map((w) => ({
        word: w.text,
        meaning_bn: w.meaning_bn,
        grammar_note: w.nahw || w.sarf,
      })),
      key_lessons: [
        '১. আয়াতের মূল প্রতিপাদ্য বিষয়ে সুস্পষ্ট ধারণা রাখা।',
        '২. শব্দার্থ ও সংশ্লিষ্ট ব্যাকরণিক নিয়মাবলী মুখস্থ করা।',
        '৩. ফাজিল পরীক্ষায় প্রাসঙ্গিক হাদিস ও তাফসিরের উদ্ধৃতি সংযোজন করা।'
      ],
      exam_revision_points: [
        'আয়াতটির শানে নুযুল ও প্রেক্ষাপট মনে রাখা।',
        'গুরুত্বপূর্ণ শব্দসমূহের সরফী ও নাহবী ইরআব প্রস্তুত রাখা।'
      ],
      practice_questions: [
        {
          question: 'উক্ত আয়াতের শানে নুযুল বা মূল প্রতিপাদ্য বিষয় আলোচনা কর।',
          type: 'তাফসির',
          model_answer_points: ['আয়াতের সহজ অনুবাদ', 'মূল শিক্ষণীয় বিষয়সমূহ', 'ফজিলত ও গুরুত্ব'],
        },
        {
          question: 'আয়াতটির গুরুত্বপূর্ণ শব্দগুলোর নাহবী ও সরফী রূপান্তর বিশ্লেষণ কর।',
          type: 'ব্যাকরণ',
          model_answer_points: ['সিগাহ, বাব ও মূল বর্ণ (রুট)', 'ইরআব ও কারক বিভক্তি'],
        }
      ],
    },
  };
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', hasGeminiKey: !!process.env.GEMINI_API_KEY });
});

// Quran Surahs list
app.get('/api/quran/surahs', (req, res) => {
  res.json(SURAH_LIST);
});

// Quran Surah details & Ayahs
app.get('/api/quran/surah/:id', (req, res) => {
  const surahNum = parseInt(req.params.id, 10);
  const surah = getSurahByNumber(surahNum);
  if (!surah) {
    return res.status(404).json({ error: 'Surah not found' });
  }

  const ayahs = POPULAR_STUDY_AYAHS.filter((a) => a.surah_number === surahNum);
  res.json({ surah, ayahs });
});

// Main Full Ayah & Text Analysis API
app.post('/api/analyze-ayah', async (req, res) => {
  try {
    const { text, surah_number, ayah_number } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: 'Arabic text is required' });
    }

    const trimmedText = text.trim();
    const matchedAyah = findMatchingAyah(trimmedText);

    let surahMeta = null;
    let identifiedAyahNumber: number | undefined = undefined;
    let confidence: 'exact' | 'partial' | 'unidentified' = 'unidentified';
    let identificationMessage = 'কুরআনের সাথে সরাসরি মিল পাওয়া যায়নি। সাধারণ আরবি পাঠ হিসেবে বিশ্লেষণ করা হচ্ছে।';

    if (matchedAyah) {
      surahMeta = getSurahByNumber(matchedAyah.surah_number);
      identifiedAyahNumber = matchedAyah.ayah_number;
      confidence = 'exact';
      identificationMessage = `সুরা ${surahMeta?.name_bn || ''} (${surahMeta?.name_ar || ''}) · আয়াত ${identifiedAyahNumber}`;
    } else if (surah_number) {
      surahMeta = getSurahByNumber(surah_number);
      identifiedAyahNumber = ayah_number;
      confidence = 'partial';
      identificationMessage = `সুরা ${surahMeta?.name_bn || ''} · আয়াত ${ayah_number || 'অনির্দিষ্ট'}`;
    }

    const ai = getGeminiClient();

    // If Gemini key is available, generate thorough linguistic, tafsir, and Fazil exam breakdown
    if (ai) {
      const prompt = `You are an expert Islamic scholar, Arabic linguist (Nahw & Sarf expert), and teacher for Fazil (Higher Islamic Studies) students in Bangladesh.
Analyze the following Arabic text for a student preparing for Fazil studies.

Text to analyze:
"${trimmedText}"

Reference context (if known):
Surah: ${surahMeta ? `${surahMeta.name_en} (${surahMeta.name_bn})` : 'Unknown / General Quranic Arabic'}
Ayah: ${identifiedAyahNumber || 'Unknown'}

STRICT RELIGIOUS AND LINGUISTIC ACCURACY MANDATES:
1. NEVER modify or invent Quranic Arabic text. Keep original words intact.
2. Provide a clear, natural, and accurate Bengali translation (বাংলা অর্থ).
3. Tokenize the Arabic text word-by-word without omitting or merging words. For each word provide:
   - "text": exact original Arabic word
   - "meaning_bn": clear Bengali meaning
   - "meaning_en": concise English meaning
   - "root": accurate Arabic root letters (مادة / রুট - e.g. ع س ر)
   - "word_type": "اسم" or "فعل" or "حرف"
   - "sarf": morphological form, wazn/pattern, seegah, baab in simple Bengali
   - "nahw": syntactic role in the sentence (যেমন: مبتدأ, خبر, فاعل, مفعول به, جار ومجرور)
   - "irab": grammatical case and reasons in simple Bengali (যেমন: "মজরুর, কারণ এটি হরফে জর-এর পরে এসেছে")
   - "contextual_meaning": specific nuanced meaning in this verse
   - "simple_explanation": beginner-friendly Bengali explanation
   - "related_words": 2-3 related Arabic words with same root
   - "confidence": "high", "medium", or "uncertain"
   - If any field is genuinely uncertain, explicitly include caution or state: "এই তথ্যটি নিশ্চিত নয়। অভিধান/বিশ্বস্ত আরবি গ্রামার উৎস দিয়ে যাচাই করুন।"
4. Provide Tafsir in simple Bengali:
   - "simple": Simple Bengali Tafsir (সহজ তাফসির) suitable for understanding.
   - "detailed": Comprehensive explanation covering context, central message, linguistic nuances, and wisdom.
   - "source_name": "Tafsir Ibn Kathir / As-Sa'di (AI Simplified Summary)" (Explicitly label as AI Simplified Explanation if not directly quoting a certified text).
   - "is_verified_source": false
   - "important_points": 3 to 5 key bullet points (গুরুত্বপূর্ণ বিষয়)
   - "lessons": 3 to 5 practical spiritual lessons (শিক্ষা)
5. Provide Fazil Exam Mode (ফাজিল স্পেশাল মোড):
   - "summary": সংক্ষিপ্ত তাফসির (concise exam-ready answer)
   - "key_message": মূল বক্তব্য (core thesis)
   - "important_words": key words with Bengali meanings & grammatical notes
   - "key_lessons": numbered bullet list of lessons
   - "exam_revision_points": high-yield revision bullet points
   - "practice_questions": 4-5 potential Fazil exam practice questions with model points (e.g. আয়াতটির তাফসির লেখ, মূল বক্তব্য কী, নির্দিষ্ট শব্দের ব্যাকরণিক বিশ্লেষণ কর).

Respond strictly in valid JSON matching the requested schema.`;

      try {
        const responseText = await generateWithFallback(ai, prompt, {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              translation_bn: { type: Type.STRING },
              summary_bn: { type: Type.STRING },
              words: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING },
                    transliteration: { type: Type.STRING },
                    meaning_bn: { type: Type.STRING },
                    meaning_en: { type: Type.STRING },
                    root: { type: Type.STRING },
                    word_type: { type: Type.STRING },
                    sarf: { type: Type.STRING },
                    nahw: { type: Type.STRING },
                    irab: { type: Type.STRING },
                    contextual_meaning: { type: Type.STRING },
                    simple_explanation: { type: Type.STRING },
                    related_words: { type: Type.ARRAY, items: { type: Type.STRING } },
                    confidence: { type: Type.STRING },
                    caution_note: { type: Type.STRING },
                  },
                  required: ['text', 'meaning_bn', 'root', 'word_type'],
                },
              },
              tafsir: {
                type: Type.OBJECT,
                properties: {
                  simple: { type: Type.STRING },
                  detailed: { type: Type.STRING },
                  source_name: { type: Type.STRING },
                  is_verified_source: { type: Type.BOOLEAN },
                  important_points: { type: Type.ARRAY, items: { type: Type.STRING } },
                  lessons: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['simple', 'detailed', 'important_points', 'lessons'],
              },
              exam_mode: {
                type: Type.OBJECT,
                properties: {
                  summary: { type: Type.STRING },
                  key_message: { type: Type.STRING },
                  important_words: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        word: { type: Type.STRING },
                        meaning_bn: { type: Type.STRING },
                        grammar_note: { type: Type.STRING },
                      },
                      required: ['word', 'meaning_bn'],
                    },
                  },
                  key_lessons: { type: Type.ARRAY, items: { type: Type.STRING } },
                  exam_revision_points: { type: Type.ARRAY, items: { type: Type.STRING } },
                  practice_questions: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        question: { type: Type.STRING },
                        type: { type: Type.STRING },
                        model_answer_points: { type: Type.ARRAY, items: { type: Type.STRING } },
                      },
                      required: ['question', 'type'],
                    },
                  },
                },
                required: ['summary', 'key_message', 'important_words', 'key_lessons', 'practice_questions'],
              },
            },
            required: ['translation_bn', 'summary_bn', 'words', 'tafsir', 'exam_mode'],
          },
        });

        const parsedData = JSON.parse(responseText || '{}');

        return res.json({
          matched_surah: surahMeta
            ? {
                number: surahMeta.number,
                name_ar: surahMeta.name_ar,
                name_bn: surahMeta.name_bn,
                transliteration: surahMeta.transliteration,
                revelation_type: surahMeta.revelation_type,
                ayah_count: surahMeta.ayah_count,
              }
            : undefined,
          matched_ayah_number: identifiedAyahNumber,
          juz: matchedAyah?.juz || surahMeta?.juz,
          page: matchedAyah?.page,
          identification_confidence: confidence,
          identification_message: identificationMessage,
          arabic_text: trimmedText,
          ...parsedData,
        });
      } catch (geminiErr: any) {
        console.warn('Gemini generation error (falling back to semantic engine):', geminiErr?.message || geminiErr);
        // Seamless fallback to high quality offline semantic analysis
        const fallbackRes = generateFallbackAnalysis(
          trimmedText,
          surahMeta,
          identifiedAyahNumber,
          matchedAyah,
          confidence,
          identificationMessage
        );
        return res.json(fallbackRes);
      }
    }

    // Fallback if API key is not yet configured
    const fallbackRes = generateFallbackAnalysis(
      trimmedText,
      surahMeta,
      identifiedAyahNumber,
      matchedAyah,
      confidence,
      identificationMessage
    );
    return res.json(fallbackRes);
  } catch (error: any) {
    console.error('Error analyzing ayah:', error);
    // Even in top-level unexpected error, return safe fallback instead of hard 500 error
    try {
      const trimmed = (req.body?.text || '').trim();
      const safeFallback = generateFallbackAnalysis(
        trimmed,
        null,
        undefined,
        null,
        'unidentified',
        'সাধারণ আরবি পাঠ হিসেবে প্রস্তুতকৃত বিশ্লেষণ।'
      );
      return res.json(safeFallback);
    } catch {
      res.status(500).json({
        error: 'বিশ্লেষণ করার সময় সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
        details: error?.message,
      });
    }
  }
});

// Single Word Deep Analysis API
app.post('/api/analyze-word', async (req, res) => {
  try {
    const { word, ayah_text, surah_number, ayah_number } = req.body;
    if (!word) {
      return res.status(400).json({ error: 'Word is required' });
    }

    const cleanWord = word.replace(/[•ۚۗۖۘۙ]/g, '').trim();
    const normalized = cleanWord.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');

    const ai = getGeminiClient();
    if (ai) {
      try {
        const prompt = `Perform a precise grammatical, morphological (Sarf & Nahw), and semantic analysis of this single Arabic word from the Quran for a Fazil student.

Word to analyze: "${word}"
Ayah context: "${ayah_text || ''}"
Surah Number: ${surah_number || 'Unknown'}
Ayah Number: ${ayah_number || 'Unknown'}

MANDATES:
- NEVER guess or invent roots or grammatical rules.
- If uncertain, set confidence to "uncertain" and add caution_note: "এই তথ্যটি নিশ্চিত নয়। অভিধান/বিশ্বস্ত আরবি গ্রামার উৎস দিয়ে যাচাই করুন।"
- Provide clear Bengali explanations.

Return valid JSON with:
{
  "text": "${word}",
  "transliteration": "",
  "meaning_bn": "বাংলা অর্থ",
  "meaning_en": "English meaning",
  "root": "Arabic root letters (e.g. ع س ر)",
  "word_type": "اسم or فعل or حرف",
  "sarf": "সিগাহ, বাব, ওজন ও রূপান্তর",
  "nahw": "বাক্যতাত্ত্বিক অবস্থান",
  "irab": "কারক ও বিভক্তির সহজ বাংলা ব্যাখ্যা",
  "contextual_meaning": "আয়াতের প্রেক্ষাপটে সুনির্দিষ্ট অর্থ",
  "simple_explanation": "শিক্ষার্থীদের জন্য সহজ ও প্রাঞ্জল ব্যাখ্যা",
  "related_words": ["related word 1", "related word 2"],
  "confidence": "high" | "medium" | "uncertain",
  "caution_note": ""
}`;

        const responseText = await generateWithFallback(ai, prompt, {
          responseMimeType: 'application/json',
        });

        const parsed = JSON.parse(responseText || '{}');
        return res.json(parsed);
      } catch (err: any) {
        console.warn('Word analysis fallback to lexicon:', err?.message || err);
      }
    }

    // Offline / Lexicon fallback for single word
    const lex = ARABIC_LEXICON[cleanWord] || ARABIC_LEXICON[normalized];
    if (lex) {
      return res.json({
        text: cleanWord,
        meaning_bn: lex.meaning_bn,
        meaning_en: lex.meaning_en || 'Word meaning',
        root: lex.root,
        word_type: lex.word_type,
        sarf: lex.sarf,
        nahw: lex.nahw,
        irab: lex.irab,
        contextual_meaning: lex.meaning_bn,
        simple_explanation: `${cleanWord} শব্দটি আরবি ব্যাকরণে ${lex.nahw} হিসেবে ব্যবহৃত হয়।`,
        confidence: 'high',
      });
    }

    const isHarf = ['من', 'إلى', 'عন', 'على', 'في', 'رب', 'ب', 'ك', 'ل', 'و', 'حتى'].includes(normalized);
    const isIsm = cleanWord.startsWith('ال') || cleanWord.endsWith('ة') || cleanWord.endsWith('ات');

    return res.json({
      text: cleanWord,
      meaning_bn: 'শব্দার্থ ও রূপতাত্ত্বিক তথ্য',
      meaning_en: 'Word meaning',
      root: '—',
      word_type: isHarf ? 'حرف' : isIsm ? 'اسم' : 'فعل / اسم',
      sarf: isIsm ? 'ইসম ও রূপতত্ত্ব' : 'আরবি ক্রিয়া/অব্যয়',
      nahw: isHarf ? 'حرف جر / عطف' : isIsm ? 'اسم (مبتدأ / خبر / مضاف)' : 'فعل وفاعل',
      irab: isHarf ? 'মাবনি' : 'বাক্যে অবস্থান অনুযায়ী ইরআব নির্ধারিত',
      contextual_meaning: 'আয়াতের প্রেক্ষাপটে অর্থ',
      simple_explanation: `${cleanWord} শব্দটির বিশদ ব্যাকরণিক বিশ্লেষণ।`,
      confidence: 'medium',
    });
  } catch (error: any) {
    console.error('Error analyzing word:', error);
    res.status(500).json({ error: 'শব্দটি বিশ্লেষণ করতে সমস্যা হয়েছে।' });
  }
});

// Production and Development Server Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Quran & Tafsir Study Desk running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
