import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { ArabicEditor } from './components/study/ArabicEditor';
import { AyahCard } from './components/study/AyahCard';
import { WordDetailsPanel } from './components/study/WordDetailsPanel';
import { TafsirSection } from './components/study/TafsirSection';
import { BackupModal } from './components/modals/BackupModal';
import { ApiService } from './services/api';
import { StorageService } from './services/storage';
import { AyahAnalysisResult, UserPreferences, WordAnalysis } from './types';
import { AlertCircle, RotateCcw, X, Sparkles } from 'lucide-react';

export function App() {
  // App State
  const [preferences, setPreferences] = useState<UserPreferences>(() => StorageService.getPreferences());
  const [arabicInput, setArabicInput] = useState<string>('فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا');
  const [currentAnalysis, setCurrentAnalysis] = useState<AyahAnalysisResult | null>(null);
  const [selectedWord, setSelectedWord] = useState<WordAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Backup Modal
  const [isBackupModalOpen, setIsBackupModalOpen] = useState<boolean>(false);

  // Sync theme changes to html root element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'sepia');
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else if (preferences.theme === 'sepia') {
      root.classList.add('sepia');
    }
  }, [preferences.theme]);

  // Initial automatic analysis for the default sample ayah
  useEffect(() => {
    handleAnalyze('فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا', 94, 5);
  }, []);

  const handleUpdatePreferences = (newPrefs: Partial<UserPreferences>) => {
    const updated = { ...preferences, ...newPrefs };
    setPreferences(updated);
    StorageService.savePreferences(updated);
  };

  const handleAnalyze = async (customText?: string, surahNum?: number, ayahNum?: number) => {
    const textToAnalyze = (customText !== undefined ? customText : arabicInput).trim();
    if (!textToAnalyze) return;

    setIsLoading(true);
    setLoadingStep(0);
    setErrorMessage(null);
    setSelectedWord(null);

    // Staged progression indicator
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % 4);
    }, 650);

    try {
      // Check cache first
      const cached = StorageService.getCachedAnalysis(textToAnalyze);
      let result: AyahAnalysisResult;

      if (cached && !surahNum) {
        result = cached;
      } else {
        result = await ApiService.analyzeAyah(textToAnalyze, surahNum, ayahNum);
        StorageService.setCachedAnalysis(textToAnalyze, result);
      }

      setCurrentAnalysis(result);
      if (result.words && result.words.length > 0) {
        setSelectedWord(result.words[0]);
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMessage(err.message || 'বিশ্লেষণ করার সময় ত্রুটি ঘটেছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।');
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setArabicInput('');
    setErrorMessage(null);
    setCurrentAnalysis(null);
    setSelectedWord(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2ED] dark:bg-[#181715] sepia:bg-[#F4EFE6] text-[#1C1B18] dark:text-[#EDEBE6] transition-colors selection:bg-[#3D5A40]/20 selection:text-[#1C1B18]">
      {/* Top Academic Header */}
      <Header
        preferences={preferences}
        onUpdatePreferences={handleUpdatePreferences}
        onOpenBackup={() => setIsBackupModalOpen(true)}
      />

      {/* Main Study Desk Workspace */}
      <main className="flex-1 w-full max-w-6xl mx-auto p-3.5 sm:p-6 lg:p-8 overflow-y-auto space-y-6">
        {/* Error Banner */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/80 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 text-xs sm:text-sm font-bengali flex items-start gap-3 shadow-xs">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-bold">ত্রুটি বার্তা</div>
              <div className="mt-0.5">{errorMessage}</div>
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  handleAnalyze();
                }}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-100 dark:bg-red-900/60 hover:bg-red-200 dark:hover:bg-red-900 text-red-800 dark:text-red-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>পুনরায় চেষ্টা করুন (Retry)</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="p-1 text-red-400 hover:text-red-600 dark:hover:text-red-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Primary Arabic Input Editor */}
        <ArabicEditor
          arabicInput={arabicInput}
          onChangeInput={setArabicInput}
          onAnalyze={handleAnalyze}
          onClear={handleClear}
          isLoading={isLoading}
          loadingStep={loadingStep}
          preferences={preferences}
        />

        {/* Analysis Results View */}
        {currentAnalysis && (
          <div className="space-y-6">
            {/* Grid Layout: Main Ayah View & Word Grammar Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: Ayah Card & Token Presentation & Tafsir */}
              <div className={`${selectedWord ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-5`}>
                <AyahCard
                  analysis={currentAnalysis}
                  selectedWord={selectedWord}
                  onSelectWord={(w) => setSelectedWord(w)}
                  onSaveAyah={() => {}}
                  isAyahSaved={false}
                  onAddNote={() => {}}
                  preferences={preferences}
                />

                {/* Tafsir & Fazil Exam Section */}
                <TafsirSection
                  analysis={currentAnalysis}
                  onSaveToNotes={() => {}}
                />
              </div>

              {/* Right: Word Analysis & Grammatical Inspector */}
              {selectedWord && (
                <div className="lg:col-span-5">
                  <WordDetailsPanel
                    word={selectedWord}
                    onClose={() => setSelectedWord(null)}
                    onSaveWord={() => {}}
                    isWordSaved={false}
                    onAddNote={() => {}}
                    surahNumber={currentAnalysis.matched_surah?.number}
                    ayahNumber={currentAnalysis.matched_ayah_number}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Backup Modal */}
      <BackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        onDataRestored={() => {
          setPreferences(StorageService.getPreferences());
        }}
      />
    </div>
  );
}

export default App;
