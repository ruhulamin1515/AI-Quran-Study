import React from 'react';
import { WordAnalysis } from '../../types';

interface WordTokenProps {
  word: WordAnalysis;
  isSelected: boolean;
  onSelect: (word: WordAnalysis) => void;
  fontSize: number;
  fontFamily: string;
}

export const WordToken: React.FC<WordTokenProps> = ({
  word,
  isSelected,
  onSelect,
  fontSize,
  fontFamily,
}) => {
  // Determine badge styling based on word type
  const getWordTypeBadge = () => {
    if (word.word_type?.includes('اسم')) {
      return 'bg-[#EBF0EB] dark:bg-[#2D3A2F] text-[#3D5A40] dark:text-[#A8C6AB] border-[#3D5A40]/30';
    }
    if (word.word_type?.includes('فعل')) {
      return 'bg-[#F7F1E5] dark:bg-[#383020] text-[#9C6D1F] dark:text-[#D4B070] border-[#9C6D1F]/30';
    }
    if (word.word_type?.includes('حرف')) {
      return 'bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] border-[#E5E1D8] dark:border-[#33302A]';
    }
    return 'bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] border-[#E5E1D8] dark:border-[#33302A]';
  };

  return (
    <button
      onClick={() => onSelect(word)}
      className={`group relative inline-flex flex-col items-center justify-center p-2.5 rounded-xl transition-all cursor-pointer select-text mx-1 my-1.5 ${
        isSelected
          ? 'bg-[#EBF0EB] dark:bg-[#2D3A2F] border-2 border-[#3D5A40] dark:border-[#527855] shadow-sm ring-2 ring-[#3D5A40]/20 scale-[1.02]'
          : 'bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] hover:border-[#3D5A40] dark:hover:border-[#527855] hover:bg-[#FBF9F6] dark:hover:bg-[#2A2822] shadow-2xs'
      }`}
      style={{ minWidth: '3.5rem' }}
    >
      {/* Arabic Word */}
      <span
        className="font-arabic leading-relaxed text-[#1C1B18] dark:text-[#EDEBE6] font-normal transition-colors group-hover:text-[#3D5A40] dark:group-hover:text-[#A8C6AB]"
        style={{
          fontSize: `${fontSize}px`,
          fontFamily: fontFamily === 'Amiri' ? "'Amiri', serif" : fontFamily === 'Scheherazade New' ? "'Scheherazade New', serif" : "'Noto Naskh Arabic', serif",
        }}
        dir="rtl"
      >
        {word.text}
      </span>

      {/* Meaning in Bengali / Word type tag */}
      <div className="flex items-center gap-1 mt-1">
        {word.word_type && (
          <span
            className={`text-[9px] px-1 py-0.2 rounded border font-arabic ${getWordTypeBadge()}`}
          >
            {word.word_type}
          </span>
        )}
        <span className="text-[11px] text-[#5A5A40] dark:text-[#D1CDC2] font-bengali max-w-[120px] truncate">
          {word.meaning_bn || 'শব্দার্থ'}
        </span>
      </div>

      {/* Root hint if available */}
      {word.root && word.root !== '—' && (
        <span className="text-[9px] text-[#8E8A81] dark:text-[#A8A49B] font-arabic mt-0.5">
          {word.root}
        </span>
      )}
    </button>
  );
};
