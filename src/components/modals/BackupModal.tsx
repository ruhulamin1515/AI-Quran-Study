import React, { useState, useRef } from 'react';
import { Download, Upload, Trash2, X, Check, AlertCircle, Database } from 'lucide-react';
import { StorageService } from '../../services/storage';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataRestored: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  onClose,
  onDataRestored,
}) => {
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleExport = () => {
    const dataStr = StorageService.exportAllData();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quran_study_desk_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const success = StorageService.importData(text);
        if (success) {
          setImportStatus('success');
          onDataRestored();
          setTimeout(() => {
            setImportStatus('idle');
            onClose();
          }, 1500);
        } else {
          setImportStatus('error');
          setErrorMessage('ফাইল ফরম্যাট সঠিক নয়। অনুগ্রহ করে একটি বৈধ ব্যাকআপ JSON ফাইল আপলোড করুন।');
        }
      } catch (err: any) {
        setImportStatus('error');
        setErrorMessage(err.message || 'ফাইলটি পড়তে সমস্যা হয়েছে।');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs font-sans">
      <div className="w-full max-w-md bg-white dark:bg-[#22201C] border border-[#E5E1D8] dark:border-[#33302A] rounded-2xl p-5 sm:p-6 shadow-xl space-y-4 font-bengali">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8] dark:border-[#33302A]">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#3D5A40] dark:text-[#A8C6AB]" />
            <h3 className="font-bold text-[#1C1B18] dark:text-[#EDEBE6] text-base">
              ডেটা ব্যাকআপ ও রিস্টোর
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#8E8A81] hover:text-[#1C1B18] dark:hover:text-[#EDEBE6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[#5A5A40] dark:text-[#D1CDC2] leading-relaxed">
          আপনার সংরক্ষিত শব্দমালা, প্রিয় আয়াত ও ব্যক্তিগত স্টাডি নোট আপনার ব্রাউজারে সংরক্ষিত থাকে। ডিভাইস পরিবর্তন বা সুরক্ষার জন্য ব্যাকআপ ফাইল ডাউনলোড করে রাখতে পারেন।
        </p>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {/* Export Button */}
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3D5A40] hover:bg-[#2E4430] text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>ব্যাকআপ ডাউনলোড করুন (Export JSON)</span>
          </button>

          {/* Import Button */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-[#E5E1D8] dark:border-[#33302A] bg-[#F5F2ED] dark:bg-[#2D2A24] hover:bg-[#EBE7DF] dark:hover:bg-[#38352E] text-[#5A5A40] dark:text-[#D1CDC2] font-semibold text-xs transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>ব্যাকআপ ফাইল আপলোড করুন (Import JSON)</span>
          </button>
        </div>

        {/* Status Alerts */}
        {importStatus === 'success' && (
          <div className="p-3 rounded-xl bg-[#EBF0EB] dark:bg-[#2D3A2F] border border-[#3D5A40]/40 text-[#3D5A40] dark:text-[#A8C6AB] text-xs flex items-center gap-2">
            <Check className="w-4 h-4 text-[#3D5A40]" />
            <span>ডেটা সফলভাবে রিস্টোর করা হয়েছে!</span>
          </div>
        )}

        {importStatus === 'error' && (
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/80 border border-red-200 text-red-800 dark:text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};
