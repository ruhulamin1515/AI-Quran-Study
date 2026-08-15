import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  BookMarked, 
  Maximize2, 
  Minimize2, 
  Type, 
  Download,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { UserPreferences } from '../../types';

interface HeaderProps {
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: Partial<UserPreferences>) => void;
  onOpenBackup: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  preferences,
  onUpdatePreferences,
  onOpenBackup,
}) => {
  const [showFontMenu, setShowFontMenu] = useState(false);

  const cycleTheme = () => {
    const themes: Array<'light' | 'sepia' | 'dark'> = ['light', 'sepia', 'dark'];
    const nextIndex = (themes.indexOf(preferences.theme) + 1) % themes.length;
    onUpdatePreferences({ theme: themes[nextIndex] });
  };

  const getThemeIcon = () => {
    if (preferences.theme === 'dark') return <Moon className="w-4 h-4 text-amber-400" />;
    if (preferences.theme === 'sepia') return <BookMarked className="w-4 h-4 text-amber-700" />;
    return <Sun className="w-4 h-4 text-amber-600" />;
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 border-b transition-colors bg-white/95 dark:bg-[#22201C]/95 sepia:bg-[#F4EFE6]/95 backdrop-blur-sm border-[#E5E1D8] dark:border-[#33302A] sepia:border-[#D8D3C8]">
      {/* Left: Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#3D5A40] text-white flex items-center justify-center shadow-xs font-arabic text-xl font-bold">
          ق
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#1C1B18] dark:text-[#EDEBE6] font-sans">
              Quran Study & Grammar Desk
            </h1>
            <span className="hidden sm:inline-block px-2.5 py-0.5 text-[11px] font-medium bg-[#EBF0EB] dark:bg-[#2D3A2F] text-[#3D5A40] dark:text-[#A8C6AB] border border-[#D1CDC2] dark:border-[#3D5A40]/40 rounded-full font-bengali">
              ফাজিল ও আরবি ডেস্ক
            </span>
          </div>
          <p className="text-[11px] text-[#8E8A81] dark:text-[#A8A49B] font-bengali hidden sm:block">
            কুরআন ও আরবি ব্যাকরণ, নাহব-সরফ, শব্দার্থ ও তাফসির পাঠ
          </p>
        </div>
      </div>

      {/* Right: Study & Display Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Font controls menu toggle */}
        <div className="relative">
          <button
            onClick={() => setShowFontMenu(!showFontMenu)}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              showFontMenu
                ? 'bg-[#EBF0EB] dark:bg-[#2D3A2F] border-[#3D5A40] dark:border-[#527855] text-[#3D5A40] dark:text-[#A8C6AB]'
                : 'border-[#E5E1D8] dark:border-[#33302A] hover:bg-[#EBE7DF] dark:hover:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2]'
            }`}
            title="ফন্ট ও ডিসপ্লে কন্ট্রোল"
            aria-label="Font Settings"
          >
            <Type className="w-4 h-4" />
          </button>

          {showFontMenu && (
            <div 
              className="absolute right-0 mt-2 w-64 p-3.5 bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] rounded-xl shadow-lg z-50 text-xs font-sans space-y-3"
            >
              <div>
                <label className="text-[11px] font-medium text-[#8E8A81] dark:text-[#A8A49B] font-bengali block mb-1.5">
                  আরবি ফন্ট সাইজ: {preferences.arabicFontSize}px
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      onUpdatePreferences({
                        arabicFontSize: Math.max(22, preferences.arabicFontSize - 2),
                      })
                    }
                    className="flex-1 py-1 rounded bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#1C1B18] dark:text-[#EDEBE6] font-medium hover:bg-[#EBE7DF] cursor-pointer"
                  >
                    A-
                  </button>
                  <button
                    onClick={() => onUpdatePreferences({ arabicFontSize: 32 })}
                    className="px-2 py-1 rounded text-[#8E8A81] hover:text-[#1C1B18] dark:hover:text-[#EDEBE6] cursor-pointer"
                  >
                    রিসেট
                  </button>
                  <button
                    onClick={() =>
                      onUpdatePreferences({
                        arabicFontSize: Math.min(52, preferences.arabicFontSize + 2),
                      })
                    }
                    className="flex-1 py-1 rounded bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#1C1B18] dark:text-[#EDEBE6] font-medium hover:bg-[#EBE7DF] cursor-pointer"
                  >
                    A+
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#8E8A81] dark:text-[#A8A49B] font-bengali block mb-1.5">
                  বাংলা ফন্ট সাইজ: {preferences.bengaliFontSize}px
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      onUpdatePreferences({
                        bengaliFontSize: Math.max(13, preferences.bengaliFontSize - 1),
                      })
                    }
                    className="flex-1 py-1 rounded bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#1C1B18] dark:text-[#EDEBE6] font-medium hover:bg-[#EBE7DF] cursor-pointer"
                  >
                    ছোট
                  </button>
                  <button
                    onClick={() =>
                      onUpdatePreferences({
                        bengaliFontSize: Math.min(22, preferences.bengaliFontSize + 1),
                      })
                    }
                    className="flex-1 py-1 rounded bg-[#F5F2ED] dark:bg-[#2D2A24] text-[#1C1B18] dark:text-[#EDEBE6] font-medium hover:bg-[#EBE7DF] cursor-pointer"
                  >
                    বড়
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#8E8A81] dark:text-[#A8A49B] font-bengali block mb-1.5">
                  আরবি ফন্ট স্টাইল
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {(['Amiri', 'Scheherazade New', 'Noto Naskh Arabic'] as const).map((font) => (
                    <button
                      key={font}
                      onClick={() => onUpdatePreferences({ arabicFontFamily: font })}
                      className={`px-2.5 py-1.5 rounded text-left text-xs truncate border cursor-pointer ${
                        preferences.arabicFontFamily === font
                          ? 'border-[#3D5A40] bg-[#EBF0EB] dark:bg-[#2D3A2F] text-[#3D5A40] dark:text-[#A8C6AB] font-semibold'
                          : 'border-[#E5E1D8] dark:border-[#33302A] text-[#5A5A40] dark:text-[#A8A49B]'
                      }`}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reading Mode Toggle */}
        <button
          onClick={() => onUpdatePreferences({ readingMode: !preferences.readingMode })}
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            preferences.readingMode
              ? 'bg-[#3D5A40] text-white border-[#3D5A40]'
              : 'border-[#E5E1D8] dark:border-[#33302A] text-[#5A5A40] dark:text-[#D1CDC2] hover:bg-[#EBE7DF] dark:hover:bg-[#2D2A24]'
          }`}
          title={preferences.readingMode ? 'ফুল ভিউ বন্ধ করুন' : 'মনোযোগী রিডিং মোড'}
          aria-label="Toggle Reading Mode"
        >
          {preferences.readingMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={cycleTheme}
          className="p-2 rounded-lg border border-[#E5E1D8] dark:border-[#33302A] hover:bg-[#EBE7DF] dark:hover:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] transition-colors cursor-pointer"
          title={`থিম পরিবর্তন (বর্তমান: ${preferences.theme})`}
          aria-label="Toggle Theme"
        >
          {getThemeIcon()}
        </button>

        {/* Backup / Export */}
        <button
          onClick={onOpenBackup}
          className="p-2 rounded-lg border border-[#E5E1D8] dark:border-[#33302A] hover:bg-[#EBE7DF] dark:hover:bg-[#2D2A24] text-[#5A5A40] dark:text-[#D1CDC2] transition-colors cursor-pointer"
          title="ডেটা ব্যাকআপ ও এক্সপোর্ট"
          aria-label="Backup and Restore"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
