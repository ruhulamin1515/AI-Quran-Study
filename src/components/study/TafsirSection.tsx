import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  CheckCircle2, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Lightbulb,
  FileText,
  Copy,
  Check
} from 'lucide-react';
import { AyahAnalysisResult, TafsirTab } from '../../types';

interface TafsirSectionProps {
  analysis: AyahAnalysisResult;
  onSaveToNotes?: (title: string, content: string) => void;
}

export const TafsirSection: React.FC<TafsirSectionProps> = ({
  analysis,
}) => {
  const [activeTab, setActiveTab] = useState<TafsirTab>('overview');
  const [showDetailedTafsir, setShowDetailedTafsir] = useState(false);
  const [copied, setCopied] = useState(false);

  const tabs: Array<{ id: TafsirTab; label: string; icon: React.ReactNode; isSpecial?: boolean }> = [
    { id: 'overview', label: 'সারসংক্ষেপ (Overview)', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'tafsir', label: 'সহজ তাফসির (Tafsir)', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'points', label: 'গুরুত্বপূর্ণ বিষয় (Points)', icon: <Lightbulb className="w-3.5 h-3.5" /> },
    { id: 'lessons', label: 'শিক্ষা (Lessons)', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { 
      id: 'exam', 
      label: '🎓 ফাজিল স্পেশাল মোড (Exam Mode)', 
      icon: <GraduationCap className="w-4 h-4 text-[#3D5A40] dark:text-[#A8C6AB]" />,
      isSpecial: true
    },
  ];

  const handleCopyTafsir = () => {
    const text = `সুরা: ${analysis.matched_surah?.name_bn || 'কুরআন'}\nআয়াত: ${analysis.arabic_text}\nঅনুবাদ: ${analysis.translation_bn}\n\nতাফসির:\n${analysis.tafsir.simple}\n\nশিক্ষা:\n${analysis.tafsir.lessons.join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] rounded-2xl p-4 sm:p-6 shadow-xs space-y-4 font-sans transition-all">
      {/* Tab Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#E5E1D8] dark:border-[#33302A] scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all font-bengali cursor-pointer ${
                isActive
                  ? tab.isSpecial
                    ? 'bg-[#3D5A40] text-white shadow-xs'
                    : 'bg-[#1C1B18] dark:bg-[#EDEBE6] text-white dark:text-[#1C1B18] shadow-xs'
                  : tab.isSpecial
                  ? 'bg-[#EBF0EB] dark:bg-[#2D3A2F] text-[#3D5A40] dark:text-[#A8C6AB] border border-[#3D5A40]/30 dark:border-[#3D5A40]/50 hover:bg-[#E2EAE2]'
                  : 'bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] hover:bg-[#EBE7DF] dark:hover:bg-[#38352E]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4 font-bengali">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A]">
              <div className="text-[10px] text-[#8E8A81]">সুরা নাম</div>
              <div className="font-bold text-[#1C1B18] dark:text-[#EDEBE6] mt-0.5">
                {analysis.matched_surah?.name_bn || 'কুরআনিক আয়াত'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A]">
              <div className="text-[10px] text-[#8E8A81]">অবতীর্ণের স্থান</div>
              <div className="font-bold text-[#1C1B18] dark:text-[#EDEBE6] mt-0.5">
                {analysis.matched_surah?.revelation_type === 'Makki' ? 'মাক্কী সুরা' : 'মাদানী সুরা'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A]">
              <div className="text-[10px] text-[#8E8A81]">আয়াত নম্বর</div>
              <div className="font-bold text-[#1C1B18] dark:text-[#EDEBE6] mt-0.5">
                {analysis.matched_ayah_number || '১'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A]">
              <div className="text-[10px] text-[#8E8A81]">পারা / জুয</div>
              <div className="font-bold text-[#1C1B18] dark:text-[#EDEBE6] mt-0.5">
                জুয {analysis.juz || 30}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-2">
            <h4 className="text-sm font-bold text-[#1C1B18] dark:text-[#EDEBE6] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#3D5A40] dark:text-[#A8C6AB]" />
              <span>মূল বিষয় ও সারসংক্ষেপ</span>
            </h4>
            <p className="text-[#5A5A40] dark:text-[#D1CDC2] text-xs sm:text-sm leading-relaxed">
              {analysis.summary_bn}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Simple & Detailed Tafsir */}
      {activeTab === 'tafsir' && (
        <div className="space-y-4 font-bengali">
          <div className="p-4 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[#EBF0EB] dark:bg-[#2D3A2F] text-[#3D5A40] dark:text-[#A8C6AB] text-[10px] font-bold">
                  {analysis.tafsir.source_name || 'ইবনে কাসীর ও নির্ভরযোগ্য তাফসির গ্রন্থ'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyTafsir}
                className="flex items-center gap-1 text-[11px] text-[#8E8A81] hover:text-[#1C1B18] dark:hover:text-[#EDEBE6] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#3D5A40]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'কপি হয়েছে' : 'কপি করুন'}</span>
              </button>
            </div>

            <div className="text-xs sm:text-sm text-[#1C1B18] dark:text-[#EDEBE6] leading-relaxed">
              {analysis.tafsir.simple}
            </div>

            {analysis.tafsir.detailed && (
              <div className="pt-2 border-t border-[#E5E1D8] dark:border-[#33302A]">
                <button
                  type="button"
                  onClick={() => setShowDetailedTafsir(!showDetailedTafsir)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#3D5A40] dark:text-[#A8C6AB] hover:underline cursor-pointer"
                >
                  <span>{showDetailedTafsir ? 'বিস্তারিত তাফসির লুকান' : 'বিস্তারিত তাফসির ও শানে নুযুল পড়ুন'}</span>
                  {showDetailedTafsir ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {showDetailedTafsir && (
                  <div className="mt-3 p-3.5 rounded-lg bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] text-xs text-[#5A5A40] dark:text-[#D1CDC2] leading-relaxed space-y-2">
                    <div className="font-bold text-[#1C1B18] dark:text-[#EDEBE6]">বিস্তারিত আলোচনা:</div>
                    <div className="whitespace-pre-line">{analysis.tafsir.detailed}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Important Points */}
      {activeTab === 'points' && (
        <div className="space-y-3 font-bengali">
          {analysis.tafsir.important_points.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] text-xs sm:text-sm text-[#1C1B18] dark:text-[#EDEBE6]"
            >
              <span className="w-6 h-6 rounded-full bg-[#EBF0EB] dark:bg-[#2D3A2F] text-[#3D5A40] dark:text-[#A8C6AB] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <p className="leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Lessons */}
      {activeTab === 'lessons' && (
        <div className="space-y-3 font-bengali">
          {analysis.tafsir.lessons.map((lesson, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] text-xs sm:text-sm text-[#1C1B18] dark:text-[#EDEBE6]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#3D5A40] dark:text-[#A8C6AB] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{lesson}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Fazil Exam Mode */}
      {activeTab === 'exam' && (
        <div className="space-y-4 font-bengali">
          {/* Section 1: Key Message */}
          <div className="p-4 rounded-xl bg-[#EBF0EB] dark:bg-[#2D3A2F] border border-[#3D5A40]/30 dark:border-[#3D5A40]/50 space-y-1.5">
            <div className="text-xs font-bold text-[#3D5A40] dark:text-[#A8C6AB] flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              <span>১. মূল বক্তব্য ও কেন্দ্রীয় বার্তা (পরীক্ষার ভূমিকা)</span>
            </div>
            <p className="text-xs sm:text-sm text-[#1C1B18] dark:text-[#EDEBE6] leading-relaxed font-medium">
              {analysis.exam_mode.key_message}
            </p>
          </div>

          {/* Section 2: Summary */}
          <div className="p-4 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1.5">
            <h5 className="text-xs font-bold text-[#1C1B18] dark:text-[#EDEBE6]">
              ২. সংক্ষিপ্ত তাফসির (মুফাসসিরদের অভিমত)
            </h5>
            <p className="text-xs text-[#5A5A40] dark:text-[#D1CDC2] leading-relaxed">
              {analysis.exam_mode.summary}
            </p>
          </div>

          {/* Section 3: Important Words and Grammatical Notes */}
          {analysis.exam_mode.important_words && analysis.exam_mode.important_words.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-[#1C1B18] dark:text-[#EDEBE6]">
                ৩. গুরুত্বপূর্ণ শব্দ ও ব্যাকরণিক বিশ্লেষণ (তাহকীক)
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {analysis.exam_mode.important_words.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-arabic font-bold text-base text-[#3D5A40] dark:text-[#A8C6AB]">
                        {w.word}
                      </span>
                      <span className="font-semibold text-[#1C1B18] dark:text-[#EDEBE6]">
                        {w.meaning_bn}
                      </span>
                    </div>
                    {w.grammar_note && (
                      <div className="text-[11px] text-[#5A5A40] dark:text-[#A8C6AB]/90 font-mono">
                        {w.grammar_note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 4: Key Lessons */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold text-[#1C1B18] dark:text-[#EDEBE6]">
              ৪. গুরুত্বপূর্ণ শিক্ষা (নম্বরসহ)
            </h5>
            <div className="space-y-1.5">
              {analysis.exam_mode.key_lessons.map((lesson, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] text-xs text-[#1C1B18] dark:text-[#EDEBE6]"
                >
                  <span className="font-bold text-[#3D5A40] dark:text-[#A8C6AB] shrink-0">
                    ({idx + 1})
                  </span>
                  <span className="leading-relaxed">{lesson}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Revision Points */}
          {analysis.exam_mode.exam_revision_points && analysis.exam_mode.exam_revision_points.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#F7F1E5] dark:bg-[#383020] border border-[#9C6D1F]/30 dark:border-[#9C6D1F]/40 space-y-2">
              <h5 className="text-xs font-bold text-[#9C6D1F] dark:text-[#D4B070]">
                ৫. পরীক্ষার জন্য মনে রাখার বিষয় (Revision Checklist)
              </h5>
              <ul className="space-y-1 text-xs text-[#9C6D1F] dark:text-[#D4B070] list-disc list-inside">
                {analysis.exam_mode.exam_revision_points.map((pt, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Section 6: Potential Practice Exam Questions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-bold text-[#1C1B18] dark:text-[#EDEBE6] flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#3D5A40]" />
                <span>৬. সম্ভাব্য অনুশীলনী প্রশ্ন (Fazil Exam Practice Questions)</span>
              </h5>
              <span className="text-[10px] text-[#8E8A81]">সম্ভাব্য অনুশীলনী প্রশ্ন</span>
            </div>

            <div className="space-y-2">
              {analysis.exam_mode.practice_questions.map((q, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1C1A17] border border-[#E5E1D8] dark:border-[#33302A] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1C1B18] dark:text-[#EDEBE6]">
                      প্রশ্ন {idx + 1}: {q.question}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2]">
                      {q.type}
                    </span>
                  </div>
                  {q.model_answer_points && q.model_answer_points.length > 0 && (
                    <div className="pt-1 text-[11px] text-[#8E8A81] dark:text-[#A8A49B] space-y-0.5">
                      <span className="font-semibold text-[#5A5A40] dark:text-[#D1CDC2]">উত্তর সংকেত: </span>
                      {q.model_answer_points.join(' • ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
