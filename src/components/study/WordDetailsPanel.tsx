import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Copy, 
  Info, 
  AlertTriangle, 
  Sparkles,
  Layers,
  Compass,
  FileCheck
} from 'lucide-react';
import { WordAnalysis } from '../../types';

interface WordDetailsPanelProps {
  word: WordAnalysis;
  onClose: () => void;
  onSaveWord?: (word: WordAnalysis) => void;
  isWordSaved?: boolean;
  onAddNote?: (word: WordAnalysis) => void;
  surahNumber?: number;
  ayahNumber?: number;
}

export const WordDetailsPanel: React.FC<WordDetailsPanelProps> = ({
  word,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyAnalysis = () => {
    const text = `শব্দ: ${word.text}\nঅর্থ: ${word.meaning_bn}\nরুট: ${word.root || '—'}\nপ্রকার: ${word.word_type || '—'}\nসরফ: ${word.sarf || '—'}\nনাহব: ${word.nahw || '—'}\nইরআব: ${word.irab || '—'}\nসহজ ব্যাখ্যা: ${word.simple_explanation || '—'}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 font-sans sticky top-20">
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8] dark:border-[#33302A]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3D5A40] animate-pulse" />
          <h3 className="text-sm font-bold text-[#1C1B18] dark:text-[#EDEBE6] font-sans">
            শব্দ ও ব্যাকরণ বিশ্লেষণ (تحليل الكلمة)
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-[#8E8A81] hover:text-[#1C1B18] dark:hover:text-[#EDEBE6] hover:bg-[#F5F2ED] dark:hover:bg-[#2D2A24] transition-colors cursor-pointer"
          title="বন্ধ করুন"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Hero Display of the Selected Arabic Word */}
      <div className="p-4 rounded-xl bg-[#EBF0EB] dark:bg-[#2D3A2F] border border-[#3D5A40]/30 dark:border-[#3D5A40]/50 text-center space-y-1">
        <div className="font-arabic text-3xl sm:text-4xl text-[#3D5A40] dark:text-[#EDEBE6] font-bold" dir="rtl">
          {word.text}
        </div>
        <div className="text-sm font-bold text-[#3D5A40] dark:text-[#A8C6AB] font-bengali">
          {word.meaning_bn}
        </div>
        {word.meaning_en && (
          <div className="text-xs text-[#5A5A40] dark:text-[#A8C6AB]/80">
            {word.meaning_en}
          </div>
        )}
      </div>

      {/* Action Toolbar */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopyAnalysis}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border border-[#E5E1D8] dark:border-[#33302A] bg-[#F5F2ED] dark:bg-[#2D2A24] hover:bg-[#EBE7DF] dark:hover:bg-[#3D3A33] text-[#5A5A40] dark:text-[#D1CDC2] font-bengali transition-all cursor-pointer"
          title="শব্দের ব্যাকরণ কপি করুন"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#3D5A40]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'কপি হয়েছে' : 'ব্যাকরণ নোট কপি করুন'}</span>
        </button>
      </div>

      {/* Core Grammar Attributes Table */}
      <div className="grid grid-cols-2 gap-2 text-xs font-bengali">
        {/* Root */}
        <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1">
          <div className="text-[10px] text-[#8E8A81] dark:text-[#A8A49B] flex items-center gap-1">
            <Compass className="w-3 h-3 text-[#3D5A40]" />
            <span>মূলবর্ণ (Root / الجذر)</span>
          </div>
          <div className="font-arabic font-bold text-base text-[#1C1B18] dark:text-[#EDEBE6] tracking-widest" dir="rtl">
            {word.root || '—'}
          </div>
        </div>

        {/* Word Type */}
        <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1">
          <div className="text-[10px] text-[#8E8A81] dark:text-[#A8A49B] flex items-center gap-1">
            <Layers className="w-3 h-3 text-[#3D5A40]" />
            <span>শব্দের প্রকার (نوع الكلمة)</span>
          </div>
          <div className="font-bold text-xs text-[#3D5A40] dark:text-[#A8C6AB]">
            {word.word_type || 'ইসম / ফে\'ল'}
          </div>
        </div>
      </div>

      {/* Detailed Grammatical Breakdown (Sarf, Nahw, Irab) */}
      <div className="space-y-2.5 text-xs font-bengali">
        {/* Sarf / Morphology */}
        {word.sarf && (
          <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1">
            <div className="text-[11px] font-bold text-[#5A5A40] dark:text-[#D1CDC2] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3D5A40]" />
              <span>সরফ ও রূপতত্ত্ব (الصرف و الصيغة):</span>
            </div>
            <p className="text-xs text-[#1C1B18] dark:text-[#EDEBE6] leading-relaxed pl-3 font-sans">
              {word.sarf}
            </p>
          </div>
        )}

        {/* Nahw / Syntax */}
        {word.nahw && (
          <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1">
            <div className="text-[11px] font-bold text-[#5A5A40] dark:text-[#D1CDC2] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span>নাহব ও বাক্যে অবস্থান (الموقع الإعرابي):</span>
            </div>
            <p className="text-xs text-[#1C1B18] dark:text-[#EDEBE6] leading-relaxed pl-3 font-sans">
              {word.nahw}
            </p>
          </div>
        )}

        {/* Irab */}
        {word.irab && (
          <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1">
            <div className="text-[11px] font-bold text-[#5A5A40] dark:text-[#D1CDC2] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
              <span>ইরআব ও কারক বিভক্তি (الإعراب):</span>
            </div>
            <p className="text-xs text-[#1C1B18] dark:text-[#EDEBE6] leading-relaxed pl-3 font-sans">
              {word.irab}
            </p>
          </div>
        )}

        {/* Simple Bengali Explanation */}
        {word.simple_explanation && (
          <div className="p-3 rounded-xl bg-[#EBF0EB]/60 dark:bg-[#2D3A2F]/60 border border-[#3D5A40]/25 text-[#1C1B18] dark:text-[#EDEBE6] space-y-1">
            <div className="text-[11px] font-bold text-[#3D5A40] dark:text-[#A8C6AB] flex items-center gap-1">
              <Info className="w-3.5 h-3.5" />
              <span>সহজ শিক্ষার্থী নোট:</span>
            </div>
            <p className="text-xs leading-relaxed">
              {word.simple_explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
