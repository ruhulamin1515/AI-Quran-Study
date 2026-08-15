import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Trash2, 
  Copy, 
  Check, 
  ClipboardPaste, 
  BookOpen, 
  Loader2,
  CornerDownLeft,
  RotateCcw,
  Type
} from 'lucide-react';
import { UserPreferences } from '../../types';

interface ArabicEditorProps {
  arabicInput: string;
  onChangeInput: (val: string) => void;
  onAnalyze: (customText?: string, surahNum?: number, ayahNum?: number) => void;
  onClear: () => void;
  isLoading: boolean;
  loadingStep: number;
  preferences: UserPreferences;
}

const SAMPLE_VERSES = [
  {
    label: 'সুরা আশ-শারহ (৯৪:৫-৬)',
    title: 'সুরা আশ-শারহ (৯৪:৫)',
    text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    surahNumber: 94,
    ayahNumber: 5,
  },
  {
    label: 'আয়াতুল কুরসি (২:২৫৫)',
    title: 'আয়াতুল কুরসি (২:২৫৫)',
    text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
    surahNumber: 2,
    ayahNumber: 255,
  },
  {
    label: 'সুরা আল-ফাতিহা (১:১-৪)',
    title: 'সুরা আল-ফাতিহা (১:১-৪)',
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ • الرَّحْمَٰنِ الرَّحِيمِ • مَالِكِ يَوْمِ الدِّينِ',
    surahNumber: 1,
    ayahNumber: 1,
  },
  {
    label: 'সুরা আল-ইখলাস (১১২:১-৪)',
    title: 'সুরা আল-ইখলাস (১১২:১-৪)',
    text: 'قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    surahNumber: 112,
    ayahNumber: 1,
  },
  {
    label: 'সুরা আল-আসর (১০৩:১-৩)',
    title: 'সুরা আল-আসর (১০৩:১-৩)',
    text: 'وَالْعَصْرِ • إِنَّ الْإِنسَانَ لَفِي خُسْرٍ • إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ',
    surahNumber: 103,
    ayahNumber: 1,
  },
  {
    label: 'সুরা আল-আলাক (৯৬:১-৩)',
    title: 'সুরা আল-আলাক (৯৬:১-৩)',
    text: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ • خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ • اقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
    surahNumber: 96,
    ayahNumber: 1,
  },
];

// Arabic Harakat / Diacritics shortcuts for quick typing
const ARABIC_HARAKAT = [
  { symbol: 'َ', name: 'যবর (Fatha)' },
  { symbol: 'ِ', name: 'যের (Kasra)' },
  { symbol: 'ُ', name: 'পেশ (Damma)' },
  { symbol: 'ً', name: 'দুই যবর (Tanween Fatha)' },
  { symbol: 'ٍ', name: 'দুই যের (Tanween Kasra)' },
  { symbol: 'ٌ', name: 'দুই পেশ (Tanween Damma)' },
  { symbol: 'ْ', name: 'সাকিন/জজম (Sukun)' },
  { symbol: 'ّ', name: 'তাশদীদ (Shaddah)' },
  { symbol: 'ٰ', name: 'খাড়া যবর (Dagger Alif)' },
  { symbol: '•', name: 'আয়াত বিরতি (Dot)' },
  { symbol: 'ء', name: 'হামযাহ (Hamza)' },
  { symbol: 'آ', name: 'আলিফ মাদ্দাহ' },
];

export const ArabicEditor: React.FC<ArabicEditorProps> = ({
  arabicInput,
  onChangeInput,
  onAnalyze,
  onClear,
  isLoading,
  loadingStep,
  preferences,
}) => {
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const isInputEmpty = !arabicInput || arabicInput.trim().length === 0;

  const handleCopy = () => {
    if (!arabicInput) return;
    navigator.clipboard.writeText(arabicInput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onChangeInput(text);
        if (textareaRef.current) {
          textareaRef.current.focus();
        }
      }
    } catch (e) {
      console.warn('Clipboard read failed:', e);
    }
  };

  // Insert diacritic or symbol at current cursor position
  const insertSymbol = (sym: string) => {
    const el = textareaRef.current;
    if (!el) {
      const current = arabicInput || '';
      onChangeInput(current + sym);
      return;
    }

    const start = el.selectionStart ?? (arabicInput ? arabicInput.length : 0);
    const end = el.selectionEnd ?? (arabicInput ? arabicInput.length : 0);
    const current = arabicInput || '';
    const newText = current.substring(0, start) + sym + current.substring(end);
    onChangeInput(newText);

    // Restore cursor position after state change
    setTimeout(() => {
      if (el) {
        el.focus();
        const nextPos = start + sym.length;
        el.setSelectionRange(nextPos, nextPos);
      }
    }, 10);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isInputEmpty && !isLoading) {
        onAnalyze(arabicInput);
      }
    }
  };

  const loadingStepsText = [
    'আরবি পাঠ ও কুরআনিক আয়াত শনাক্ত করা হচ্ছে...',
    'শব্দভিত্তিক সরফ (مورفولوجيا) ও নাহব (اعراب) বিশ্লেষণ চলছে...',
    'সহজ বাংলা অনুবাদ ও তাৎপর্য সাজানো হচ্ছে...',
    'তাফসির ও ফাজিল স্পেশাল নোট প্রস্তুত করা হচ্ছে...',
  ];

  return (
    <div id="arabic-editor-container" className="bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] rounded-2xl p-4 sm:p-6 shadow-xs transition-all">
      {/* Top Header & Presets */}
      <div className="flex flex-col gap-3 pb-3.5 border-b border-[#E5E1D8] dark:border-[#33302A]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#1C1B18] dark:text-[#EDEBE6] font-sans flex items-center gap-2">
              <span className="font-arabic text-[#3D5A40] dark:text-[#A8C6AB] text-lg">دراسة النص</span>
              <span>আরবি পাঠ ও কুরআন অধ্যয়ন ডেস্ক</span>
            </h2>
            <p className="text-xs text-[#8E8A81] dark:text-[#A8A49B] font-bengali mt-0.5">
              যেকোনো কুরআনিক আয়াত বা আরবি বাক্য লিখুন অথবা পেস্ট করে বিশদ বিশ্লেষণ দেখুন
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="paste-input-button"
              type="button"
              onClick={handlePaste}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E1D8] dark:border-[#33302A] bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] hover:bg-[#EBE7DF] text-xs font-medium font-bengali transition-colors cursor-pointer"
              title="ক্লিপবোর্ড থেকে পেস্ট করুন"
            >
              <ClipboardPaste className="w-3.5 h-3.5 text-[#3D5A40] dark:text-[#A8C6AB]" />
              <span>পেস্ট করুন</span>
            </button>

            {arabicInput && (
              <button
                id="copy-input-button"
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E1D8] dark:border-[#33302A] bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] hover:bg-[#EBE7DF] text-xs font-medium font-bengali transition-colors cursor-pointer"
                title="কপি করুন"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#3D5A40]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'কপি হয়েছে' : 'কপি'}</span>
              </button>
            )}

            {arabicInput && (
              <button
                id="clear-input-button"
                type="button"
                onClick={onClear}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 hover:bg-red-100 text-xs font-medium font-bengali transition-colors cursor-pointer"
                title="সম্পূর্ণ মুছে ফেলুন"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>মুছে ফেলুন (Clear)</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Sample Verses Chips */}
        <div>
          <div className="text-[11px] font-semibold text-[#8E8A81] dark:text-[#A8A49B] font-bengali mb-1.5 flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-[#3D5A40] dark:text-[#A8C6AB]" />
            <span>জনপ্রিয় আয়াত (১-ক্লিক বিশ্লেষণ):</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {SAMPLE_VERSES.map((sample, idx) => (
              <button
                id={`sample-verse-button-${idx}`}
                key={idx}
                type="button"
                onClick={() => {
                  onChangeInput(sample.text);
                  onAnalyze(sample.text, sample.surahNumber, sample.ayahNumber);
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-bengali bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] hover:bg-[#EBF0EB] hover:text-[#3D5A40] dark:hover:bg-[#2D3A2F] dark:hover:text-[#A8C6AB] border border-[#E5E1D8] dark:border-[#33302A] transition-colors cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Arabic Textarea Input */}
      <div className="mt-4">
        <textarea
          id="arabic-text-input"
          ref={textareaRef}
          value={arabicInput || ''}
          onChange={(e) => onChangeInput(e.target.value)}
          onInput={(e) => onChangeInput((e.currentTarget as HTMLTextAreaElement).value)}
          onKeyDown={handleKeyDown}
          placeholder="এখানে আরবি আয়াত লিখুন বা পেস্ট করুন... (যেমন: إِنَّ مَعَ الْعُسْرِ يُسْرًا)"
          rows={3}
          dir="rtl"
          className="w-full p-4 rounded-xl border border-[#E5E1D8] dark:border-[#33302A] bg-[#FBF9F6] dark:bg-[#1C1A17] text-[#1C1B18] dark:text-[#EDEBE6] focus:bg-white dark:focus:bg-[#22201C] focus:border-[#3D5A40] focus:ring-2 focus:ring-[#3D5A40]/20 focus:outline-none transition-all resize-y font-arabic"
          style={{
            fontSize: `${preferences.arabicFontSize}px`,
            lineHeight: preferences.lineHeight,
            fontFamily:
              preferences.arabicFontFamily === 'Amiri'
                ? "'Amiri', serif"
                : preferences.arabicFontFamily === 'Scheherazade New'
                ? "'Scheherazade New', serif"
                : "'Noto Naskh Arabic', serif",
          }}
        />

        {/* Quick Harakat / Diacritics Virtual Bar */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-[#F5F2ED] dark:bg-[#282622] border border-[#E5E1D8] dark:border-[#33302A]">
          <div className="flex items-center gap-1 text-[11px] text-[#8E8A81] dark:text-[#A8A49B] font-bengali">
            <span>হারাকাত ও চিহ্ন:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1" dir="rtl">
            {ARABIC_HARAKAT.map((h, idx) => (
              <button
                id={`harakat-button-${idx}`}
                key={idx}
                type="button"
                onClick={() => insertSymbol(h.symbol)}
                title={h.name}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#3D3A33] text-[#1C1B18] dark:text-[#EDEBE6] hover:bg-[#EBF0EB] hover:border-[#3D5A40] dark:hover:bg-[#2D3A2F] text-base font-arabic transition-colors cursor-pointer shadow-2xs"
              >
                {h.symbol}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading Progress State if analyzing */}
      {isLoading && (
        <div id="analysis-loading-progress" className="mt-4 p-3.5 rounded-xl bg-[#EBF0EB] dark:bg-[#2D3A2F] border border-[#3D5A40]/30 dark:border-[#3D5A40]/50">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-[#3D5A40] dark:text-[#A8C6AB] animate-spin shrink-0" />
            <div className="flex-1">
              <div className="text-xs font-semibold text-[#1C1B18] dark:text-[#EDEBE6] font-bengali">
                {loadingStepsText[loadingStep % loadingStepsText.length]}
              </div>
              <div className="w-full bg-[#D1CDC2] dark:bg-[#3D3A33] h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-[#3D5A40] dark:bg-[#A8C6AB] h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (loadingStep + 1) * 25)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3.5 border-t border-[#E5E1D8] dark:border-[#33302A]">
        <div className="text-[11px] text-[#8E8A81] font-bengali flex items-center gap-1.5">
          <CornerDownLeft className="w-3.5 h-3.5" />
          <span>কীবোর্ড শর্টকাট: <kbd className="px-1.5 py-0.5 rounded bg-[#EBE7DF] dark:bg-[#2D2A24] font-mono text-[10px]">Ctrl+Enter</kbd> চাপলে সরাসরি বিশ্লেষণ হবে</span>
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          {arabicInput && (
            <button
              id="clear-action-button"
              type="button"
              onClick={onClear}
              disabled={isLoading}
              className="px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#5A5A40] dark:text-[#D1CDC2] hover:bg-[#EBE7DF] dark:hover:bg-[#2D2A24] font-bengali transition-colors cursor-pointer border border-[#E5E1D8] dark:border-[#33302A]"
            >
              পরিষ্কার করুন (Clear)
            </button>
          )}

          <button
            id="analyze-button"
            type="button"
            onClick={() => onAnalyze(arabicInput)}
            disabled={isInputEmpty || isLoading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3D5A40] hover:bg-[#2E4430] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm font-bengali shadow-xs transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>বিশ্লেষণ চলছে...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#A8C6AB]" />
                <span>টেক্সট বিশ্লেষণ করুন (Analyze Text)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
