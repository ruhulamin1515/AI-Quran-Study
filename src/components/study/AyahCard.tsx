import React, { useState, useRef } from 'react';
import { 
  Check, 
  Copy, 
  Volume2, 
  VolumeX, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { AyahAnalysisResult, UserPreferences, WordAnalysis } from '../../types';
import { WordToken } from './WordToken';

interface AyahCardProps {
  analysis: AyahAnalysisResult;
  selectedWord: WordAnalysis | null;
  onSelectWord: (word: WordAnalysis) => void;
  onSaveAyah?: () => void;
  isAyahSaved?: boolean;
  onAddNote?: () => void;
  preferences: UserPreferences;
}

export const AyahCard: React.FC<AyahCardProps> = ({
  analysis,
  selectedWord,
  onSelectWord,
  preferences,
}) => {
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleCopy = () => {
    const textToCopy = `${analysis.arabic_text}\n\nবাংলা অনুবাদ: ${analysis.translation_bn}\n${
      analysis.matched_surah
        ? `— সুরা ${analysis.matched_surah.name_bn} (${analysis.matched_ayah_number || 1})`
        : ''
    }`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleAudio = () => {
    if (isPlayingAudio && audioRef.current) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
      return;
    }

    if (analysis.matched_surah?.number && analysis.matched_ayah_number) {
      const sPad = analysis.matched_surah.number.toString().padStart(3, '0');
      const aPad = analysis.matched_ayah_number.toString().padStart(3, '0');
      // High quality Mishary Rashid Alafasy Quran recitation CDN
      const audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${sPad}${aPad}.mp3`;

      if (!audioRef.current) {
        audioRef.current = new Audio(audioUrl);
        audioRef.current.onended = () => setIsPlayingAudio(false);
        audioRef.current.onerror = () => setIsPlayingAudio(false);
      } else {
        audioRef.current.src = audioUrl;
      }

      audioRef.current.play().then(() => {
        setIsPlayingAudio(true);
      }).catch((e) => {
        console.warn('Audio playback not supported or network error:', e);
        setIsPlayingAudio(false);
      });
    }
  };

  return (
    <div className="bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] rounded-2xl p-4 sm:p-6 shadow-xs space-y-5 transition-all">
      {/* Top Banner: Quran Identification & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5E1D8] dark:border-[#33302A]">
        <div className="flex items-center gap-2">
          {analysis.identification_confidence === 'exact' ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF0EB] dark:bg-[#2D3A2F] border border-[#3D5A40]/30 dark:border-[#3D5A40]/50 text-[#3D5A40] dark:text-[#A8C6AB] text-xs font-semibold font-bengali">
              <BookOpen className="w-3.5 h-3.5 text-[#3D5A40] dark:text-[#A8C6AB]" />
              <span>{analysis.identification_message}</span>
            </div>
          ) : analysis.identification_confidence === 'partial' ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F1E5] dark:bg-[#383020] border border-[#9C6D1F]/30 dark:border-[#9C6D1F]/50 text-[#9C6D1F] dark:text-[#D4B070] text-xs font-semibold font-bengali">
              <span>সম্ভাব্য মিল: {analysis.identification_message}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] text-xs font-medium font-bengali">
              <span>সাধারণ আরবি পাঠ বিশ্লেষণ</span>
            </div>
          )}

          {analysis.matched_surah?.revelation_type && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#8E8A81] dark:text-[#A8A49B] font-bengali">
              {analysis.matched_surah.revelation_type === 'Makki' ? 'মাক্কী' : 'মাদানী'}
            </span>
          )}
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center gap-1.5">
          {analysis.matched_surah?.number && analysis.matched_ayah_number && (
            <button
              type="button"
              onClick={toggleAudio}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isPlayingAudio
                  ? 'bg-[#3D5A40] text-white border-[#3D5A40] animate-pulse'
                  : 'bg-[#F5F2ED] dark:bg-[#2D2A24] hover:bg-[#EBE7DF] dark:hover:bg-[#3D3A33] text-[#5A5A40] dark:text-[#D1CDC2] border-[#E5E1D8] dark:border-[#33302A]'
              }`}
              title="শুনুন (অডিও তিলাওয়াত)"
            >
              {isPlayingAudio ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="font-bengali hidden sm:inline">{isPlayingAudio ? 'থামুন' : 'তিলাওয়াত'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E5E1D8] dark:border-[#33302A] bg-[#F5F2ED] dark:bg-[#2D2A24] hover:bg-[#EBE7DF] dark:hover:bg-[#3D3A33] text-[#5A5A40] dark:text-[#D1CDC2] font-bengali transition-colors cursor-pointer"
            title="অনুবাদ সহ কপি করুন"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#3D5A40]" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'কপি হয়েছে' : 'কপি'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Word Tokens Breakdown */}
      <div className="space-y-2">
        <div className="text-[11px] font-semibold text-[#8E8A81] dark:text-[#A8A49B] font-bengali flex items-center justify-between">
          <span>শব্দভিত্তিক ব্যাকরণ (نحو و صرف): নির্দিষ্ট শব্দে ক্লিক করুন</span>
          {analysis.words && (
            <span className="text-[10px] bg-[#F5F2ED] dark:bg-[#2D2A24] px-2 py-0.5 rounded-full">
              মোট {analysis.words.length} টি শব্দ
            </span>
          )}
        </div>

        <div 
          className="flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 p-4 sm:p-5 rounded-2xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A]"
          dir="rtl"
        >
          {analysis.words && analysis.words.length > 0 ? (
            analysis.words.map((word, idx) => (
              <WordToken
                key={idx}
                word={word}
                isSelected={selectedWord?.text === word.text}
                onClick={() => onSelectWord(word)}
                preferences={preferences}
              />
            ))
          ) : (
            <div 
              className="w-full text-right font-arabic leading-loose text-[#1C1B18] dark:text-[#EDEBE6]"
              style={{
                fontSize: `${preferences.arabicFontSize}px`,
                lineHeight: preferences.lineHeight,
              }}
            >
              {analysis.arabic_text}
            </div>
          )}
        </div>
      </div>

      {/* Bengali Translation */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F2ED] dark:bg-[#262420] border border-[#E5E1D8] dark:border-[#33302A] space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-[#3D5A40] dark:text-[#A8C6AB] font-sans flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>অনুবাদ (Bangla Translation)</span>
        </div>
        <p 
          className="text-[#1C1B18] dark:text-[#EDEBE6] font-bengali leading-relaxed font-medium"
          style={{
            fontSize: `${preferences.bengaliFontSize}px`,
          }}
        >
          {analysis.translation_bn}
        </p>
      </div>

      {/* Quick Summary Note */}
      {analysis.summary_bn && (
        <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#1E1D19] border border-[#E5E1D8] dark:border-[#33302A] text-xs font-bengali text-[#5A5A40] dark:text-[#D1CDC2] flex items-start gap-2">
          <span className="font-bold text-[#3D5A40] dark:text-[#A8C6AB] shrink-0">💡 সারসংক্ষেপ:</span>
          <span>{analysis.summary_bn}</span>
        </div>
      )}
    </div>
  );
};
