import { AyahItem, SurahMeta } from '../types';

export const SURAH_LIST: SurahMeta[] = [
  { number: 1, name_ar: "الفاتحة", name_en: "Al-Fatihah", name_bn: "আল-ফাতিহা", transliteration: "Al-Fatihah", meaning_bn: "সূচনা", ayah_count: 7, revelation_type: "Makki", revelation_order: 5, juz: 1 },
  { number: 2, name_ar: "البقرة", name_en: "Al-Baqarah", name_bn: "আল-বাক্বারাহ", transliteration: "Al-Baqarah", meaning_bn: "গাভী", ayah_count: 286, revelation_type: "Madani", revelation_order: 87, juz: 1 },
  { number: 3, name_ar: "آل عمران", name_en: "Ali 'Imran", name_bn: "আলে ইমরান", transliteration: "Ali 'Imran", meaning_bn: "ইমরানের পরিবার", ayah_count: 200, revelation_type: "Madani", revelation_order: 89, juz: 3 },
  { number: 4, name_ar: "النساء", name_en: "An-Nisa", name_bn: "আন-নিসা", transliteration: "An-Nisa", meaning_bn: "নারী", ayah_count: 176, revelation_type: "Madani", revelation_order: 92, juz: 4 },
  { number: 5, name_ar: "المائدة", name_en: "Al-Ma'idah", name_bn: "আল-মায়িদাহ", transliteration: "Al-Ma'idah", meaning_bn: "খাদ্য পরিবেশিত টেবিল", ayah_count: 120, revelation_type: "Madani", revelation_order: 112, juz: 6 },
  { number: 6, name_ar: "الأنعام", name_en: "Al-An'am", name_bn: "আল-আনআম", transliteration: "Al-An'am", meaning_bn: "গৃহপালিত পশু", ayah_count: 165, revelation_type: "Makki", revelation_order: 55, juz: 7 },
  { number: 7, name_ar: "الأعراف", name_en: "Al-A'raf", name_bn: "আল-আরাফ", transliteration: "Al-A'raf", meaning_bn: "উঁচু স্থানসমূহ", ayah_count: 206, revelation_type: "Makki", revelation_order: 39, juz: 8 },
  { number: 8, name_ar: "الأنفال", name_en: "Al-Anfal", name_bn: "আল-আনফাল", transliteration: "Al-Anfal", meaning_bn: "যুদ্ধলব্ধ সম্পদ", ayah_count: 75, revelation_type: "Madani", revelation_order: 88, juz: 9 },
  { number: 9, name_ar: "التوبة", name_en: "At-Tawbah", name_bn: "আত-তাওবাহ", transliteration: "At-Tawbah", meaning_bn: "অনুশোচনা", ayah_count: 129, revelation_type: "Madani", revelation_order: 113, juz: 10 },
  { number: 10, name_ar: "يونس", name_en: "Yunus", name_bn: "ইউনুস", transliteration: "Yunus", meaning_bn: "ইউনুস (আ.)", ayah_count: 109, revelation_type: "Makki", revelation_order: 51, juz: 11 },
  { number: 11, name_ar: "هود", name_en: "Hud", name_bn: "হূদ", transliteration: "Hud", meaning_bn: "হূদ (আ.)", ayah_count: 123, revelation_type: "Makki", revelation_order: 52, juz: 11 },
  { number: 12, name_ar: "يوسف", name_en: "Yusuf", name_bn: "ইউসুফ", transliteration: "Yusuf", meaning_bn: "ইউসুফ (আ.)", ayah_count: 111, revelation_type: "Makki", revelation_order: 53, juz: 12 },
  { number: 13, name_ar: "الرعد", name_en: "Ar-Ra'd", name_bn: "আর-রাদ", transliteration: "Ar-Ra'd", meaning_bn: "বজ্রপাত", ayah_count: 43, revelation_type: "Madani", revelation_order: 96, juz: 13 },
  { number: 14, name_ar: "إبراهيم", name_en: "Ibrahim", name_bn: "ইব্রাহিম", transliteration: "Ibrahim", meaning_bn: "ইব্রাহিম (আ.)", ayah_count: 52, revelation_type: "Makki", revelation_order: 72, juz: 13 },
  { number: 15, name_ar: "الحجر", name_en: "Al-Hijr", name_bn: "আল-হিজর", transliteration: "Al-Hijr", meaning_bn: "পাথুরে অঞ্চল", ayah_count: 99, revelation_type: "Makki", revelation_order: 54, juz: 14 },
  { number: 16, name_ar: "النحل", name_en: "An-Nahl", name_bn: "আন-নাহল", transliteration: "An-Nahl", meaning_bn: "মৌমাছি", ayah_count: 128, revelation_type: "Makki", revelation_order: 70, juz: 14 },
  { number: 17, name_ar: "الإسراء", name_en: "Al-Isra", name_bn: "আল-ইসরা", transliteration: "Al-Isra", meaning_bn: "নৈশভ্রমণ", ayah_count: 111, revelation_type: "Makki", revelation_order: 50, juz: 15 },
  { number: 18, name_ar: "الكهف", name_en: "Al-Kahf", name_bn: "আল-কাহফ", transliteration: "Al-Kahf", meaning_bn: "গুহা", ayah_count: 110, revelation_type: "Makki", revelation_order: 69, juz: 15 },
  { number: 19, name_ar: "مريم", name_en: "Maryam", name_bn: "মারইয়াম", transliteration: "Maryam", meaning_bn: "মারইয়াম (আ.)", ayah_count: 98, revelation_type: "Makki", revelation_order: 44, juz: 16 },
  { number: 20, name_ar: "طه", name_en: "Ta-Ha", name_bn: "ত্বা-হা", transliteration: "Ta-Ha", meaning_bn: "ত্বা-হা", ayah_count: 135, revelation_type: "Makki", revelation_order: 45, juz: 16 },
  { number: 21, name_ar: "الأنبياء", name_en: "Al-Anbiya", name_bn: "আল-আম্বিয়া", transliteration: "Al-Anbiya", meaning_bn: "নবীগণ", ayah_count: 112, revelation_type: "Makki", revelation_order: 73, juz: 17 },
  { number: 22, name_ar: "الحج", name_en: "Al-Hajj", name_bn: "আল-হাজ্জ", transliteration: "Al-Hajj", meaning_bn: "হজ্জ", ayah_count: 78, revelation_type: "Madani", revelation_order: 103, juz: 17 },
  { number: 23, name_ar: "المؤمنون", name_en: "Al-Mu'minun", name_bn: "আল-মুমিনুন", transliteration: "Al-Mu'minun", meaning_bn: "বিশ্বাসীগণ", ayah_count: 118, revelation_type: "Makki", revelation_order: 74, juz: 18 },
  { number: 24, name_ar: "النور", name_en: "An-Nur", name_bn: "আন-নূর", transliteration: "An-Nur", meaning_bn: "আলো", ayah_count: 64, revelation_type: "Madani", revelation_order: 102, juz: 18 },
  { number: 25, name_ar: "الفرقان", name_en: "Al-Furqan", name_bn: "আল-ফুরকান", transliteration: "Al-Furqan", meaning_bn: "সত্য ও মিথ্যার পার্থক্যকারী", ayah_count: 77, revelation_type: "Makki", revelation_order: 42, juz: 18 },
  { number: 26, name_ar: "الشعراء", name_en: "Ash-Shu'ara", name_bn: "আশ-শুআরা", transliteration: "Ash-Shu'ara", meaning_bn: "কবিগণ", ayah_count: 227, revelation_type: "Makki", revelation_order: 47, juz: 19 },
  { number: 27, name_ar: "النمل", name_en: "An-Naml", name_bn: "আন-নামল", transliteration: "An-Naml", meaning_bn: "পিপীলিকা", ayah_count: 93, revelation_type: "Makki", revelation_order: 48, juz: 19 },
  { number: 28, name_ar: "القصص", name_en: "Al-Qasas", name_bn: "আল-ক্বাসাস", transliteration: "Al-Qasas", meaning_bn: "কাহিনী", ayah_count: 88, revelation_type: "Makki", revelation_order: 49, juz: 20 },
  { number: 29, name_ar: "العنكبوت", name_en: "Al-'Ankabut", name_bn: "আল-আনকাবুত", transliteration: "Al-'Ankabut", meaning_bn: "মাকড়সা", ayah_count: 69, revelation_type: "Makki", revelation_order: 85, juz: 20 },
  { number: 30, name_ar: "الروم", name_en: "Ar-Rum", name_bn: "আর-রূম", transliteration: "Ar-Rum", meaning_bn: "রোমান জাতি", ayah_count: 60, revelation_type: "Makki", revelation_order: 84, juz: 21 },
  { number: 31, name_ar: "لقمان", name_en: "Luqman", name_bn: "লুকমান", transliteration: "Luqman", meaning_bn: "লুকমান", ayah_count: 34, revelation_type: "Makki", revelation_order: 57, juz: 21 },
  { number: 32, name_ar: "السجدة", name_en: "As-Sajdah", name_bn: "আস-সাজদাহ", transliteration: "As-Sajdah", meaning_bn: "সিজদা", ayah_count: 30, revelation_type: "Makki", revelation_order: 75, juz: 21 },
  { number: 33, name_ar: "الأحزاب", name_en: "Al-Ahzab", name_bn: "আল-আহযাব", transliteration: "Al-Ahzab", meaning_bn: "সম্মিলিত দল", ayah_count: 73, revelation_type: "Madani", revelation_order: 90, juz: 21 },
  { number: 34, name_ar: "سبأ", name_en: "Saba", name_bn: "সাবা", transliteration: "Saba", meaning_bn: "সাবা জাতি", ayah_count: 54, revelation_type: "Makki", revelation_order: 58, juz: 22 },
  { number: 35, name_ar: "فاطر", name_en: "Fatir", name_bn: "ফাতির", transliteration: "Fatir", meaning_bn: "সৃষ্টিকর্তা", ayah_count: 45, revelation_type: "Makki", revelation_order: 43, juz: 22 },
  { number: 36, name_ar: "يس", name_en: "Ya-Sin", name_bn: "ইয়াসিন", transliteration: "Ya-Sin", meaning_bn: "ইয়াসিন", ayah_count: 83, revelation_type: "Makki", revelation_order: 41, juz: 22 },
  { number: 37, name_ar: "الصافات", name_en: "As-Saffat", name_bn: "আস-সাফফাত", transliteration: "As-Saffat", meaning_bn: "সারিবদ্ধভাবে দাঁড়ানো", ayah_count: 182, revelation_type: "Makki", revelation_order: 56, juz: 23 },
  { number: 38, name_ar: "ص", name_en: "Sad", name_bn: "সোয়াদ", transliteration: "Sad", meaning_bn: "সোয়াদ", ayah_count: 88, revelation_type: "Makki", revelation_order: 38, juz: 23 },
  { number: 39, name_ar: "الزمر", name_en: "Az-Zumar", name_bn: "আজ-জুমার", transliteration: "Az-Zumar", meaning_bn: "দলসমূহ", ayah_count: 75, revelation_type: "Makki", revelation_order: 59, juz: 23 },
  { number: 40, name_ar: "غافر", name_en: "Ghafir", name_bn: "গাফির", transliteration: "Ghafir", meaning_bn: "ক্ষমাকারী", ayah_count: 85, revelation_type: "Makki", revelation_order: 60, juz: 24 },
  { number: 41, name_ar: "فصلت", name_en: "Fussilat", name_bn: "ফুসসিলাত", transliteration: "Fussilat", meaning_bn: "সুস্পষ্ট বিবরণ", ayah_count: 54, revelation_type: "Makki", revelation_order: 61, juz: 24 },
  { number: 42, name_ar: "الشورى", name_en: "Ash-Shura", name_bn: "আশ-শুরা", transliteration: "Ash-Shura", meaning_bn: "পরামর্শ", ayah_count: 53, revelation_type: "Makki", revelation_order: 62, juz: 25 },
  { number: 43, name_ar: "الزخرف", name_en: "Az-Zukhruf", name_bn: "আজ-জু Ruf", transliteration: "Az-Zukhruf", meaning_bn: "স্বর্ণালংকার", ayah_count: 89, revelation_type: "Makki", revelation_order: 63, juz: 25 },
  { number: 44, name_ar: "الدخان", name_en: "Ad-Dukhan", name_bn: "আদ-দুখান", transliteration: "Ad-Dukhan", meaning_bn: "ধোঁয়া", ayah_count: 59, revelation_type: "Makki", revelation_order: 64, juz: 25 },
  { number: 45, name_ar: "الجاثية", name_en: "Al-Jathiyah", name_bn: "আল-জাছিয়াহ", transliteration: "Al-Jathiyah", meaning_bn: "নতজানু", ayah_count: 37, revelation_type: "Makki", revelation_order: 65, juz: 25 },
  { number: 46, name_ar: "الأحقاف", name_en: "Al-Ahqaf", name_bn: "আল-আহকাফ", transliteration: "Al-Ahqaf", meaning_bn: "বালির পাহাড়সমূহ", ayah_count: 35, revelation_type: "Makki", revelation_order: 66, juz: 26 },
  { number: 47, name_ar: "محمد", name_en: "Muhammad", name_bn: "মুহাম্মদ", transliteration: "Muhammad", meaning_bn: "মুহাম্মদ (সা.)", ayah_count: 38, revelation_type: "Madani", revelation_order: 95, juz: 26 },
  { number: 48, name_ar: "الفتح", name_en: "Al-Fath", name_bn: "আল-ফাতহ", transliteration: "Al-Fath", meaning_bn: "বিজয়", ayah_count: 29, revelation_type: "Madani", revelation_order: 111, juz: 26 },
  { number: 49, name_ar: "الحجرات", name_en: "Al-Hujurat", name_bn: "আল-হুজুরাত", transliteration: "Al-Hujurat", meaning_bn: "কক্ষসমূহ", ayah_count: 18, revelation_type: "Madani", revelation_order: 106, juz: 26 },
  { number: 50, name_ar: "ق", name_en: "Qaf", name_bn: "ক্বাফ", transliteration: "Qaf", meaning_bn: "ক্বাফ", ayah_count: 45, revelation_type: "Makki", revelation_order: 34, juz: 26 },
  { number: 51, name_ar: "الذاريات", name_en: "Adh-Dhariyat", name_bn: "আয-যারিয়াত", transliteration: "Adh-Dhariyat", meaning_bn: "বিক্ষেপকারী বাতাস", ayah_count: 60, revelation_type: "Makki", revelation_order: 67, juz: 26 },
  { number: 52, name_ar: "الطور", name_en: "At-Tur", name_bn: "আত-তুর", transliteration: "At-Tur", meaning_bn: "তুর পাহাড়", ayah_count: 49, revelation_type: "Makki", revelation_order: 76, juz: 27 },
  { number: 53, name_ar: "النجم", name_en: "An-Najm", name_bn: "আন-নাজম", transliteration: "An-Najm", meaning_bn: "নক্ষত্র", ayah_count: 62, revelation_type: "Makki", revelation_order: 23, juz: 27 },
  { number: 54, name_ar: "القمر", name_en: "Al-Qamar", name_bn: "আল-ক্বামার", transliteration: "Al-Qamar", meaning_bn: "চাঁদ", ayah_count: 55, revelation_type: "Makki", revelation_order: 37, juz: 27 },
  { number: 55, name_ar: "الرحمن", name_en: "Ar-Rahman", name_bn: "আর-রহমান", transliteration: "Ar-Rahman", meaning_bn: "পরম দয়ালু", ayah_count: 78, revelation_type: "Madani", revelation_order: 97, juz: 27 },
  { number: 56, name_ar: "الواقعة", name_en: "Al-Waqi'ah", name_bn: "আল-ওয়াকিয়াহ", transliteration: "Al-Waqi'ah", meaning_bn: "অনিবার্য ঘটনা", ayah_count: 96, revelation_type: "Makki", revelation_order: 46, juz: 27 },
  { number: 57, name_ar: "الحديد", name_en: "Al-Hadid", name_bn: "আল-হাদিদ", transliteration: "Al-Hadid", meaning_bn: "লোহা", ayah_count: 29, revelation_type: "Madani", revelation_order: 94, juz: 27 },
  { number: 58, name_ar: "المجادلة", name_en: "Al-Mujadila", name_bn: "আল-মুজাদালাহ", transliteration: "Al-Mujadila", meaning_bn: "বাদানুবাদকারিণী", ayah_count: 22, revelation_type: "Madani", revelation_order: 105, juz: 28 },
  { number: 59, name_ar: "الحشر", name_en: "Al-Hashr", name_bn: "আল-হাশর", transliteration: "Al-Hashr", meaning_bn: "সমাবেশ", ayah_count: 24, revelation_type: "Madani", revelation_order: 101, juz: 28 },
  { number: 60, name_ar: "الممتحنة", name_en: "Al-Mumtahanah", name_bn: "আল-মুমতাহানাহ", transliteration: "Al-Mumtahanah", meaning_bn: "পরীক্ষিতা নারী", ayah_count: 13, revelation_type: "Madani", revelation_order: 91, juz: 28 },
  { number: 61, name_ar: "الصف", name_en: "As-Saff", name_bn: "আস-সাফ", transliteration: "As-Saff", meaning_bn: "সারিবদ্ধ সৈন্যদল", ayah_count: 14, revelation_type: "Madani", revelation_order: 109, juz: 28 },
  { number: 62, name_ar: "الجمعة", name_en: "Al-Jumu'ah", name_bn: "আল-জুমুআহ", transliteration: "Al-Jumu'ah", meaning_bn: "সম্মিলন / জুমার দিন", ayah_count: 11, revelation_type: "Madani", revelation_order: 110, juz: 28 },
  { number: 63, name_ar: "المنافقون", name_en: "Al-Munafiqun", name_bn: "আল-মুনাফিকুন", transliteration: "Al-Munafiqun", meaning_bn: "কপট বিশ্বাসীগণ", ayah_count: 11, revelation_type: "Madani", revelation_order: 104, juz: 28 },
  { number: 64, name_ar: "التغابن", name_en: "At-Taghabun", name_bn: "আত-তাগাবুন", transliteration: "At-Taghabun", meaning_bn: "লাভ-ক্ষতি", ayah_count: 18, revelation_type: "Madani", revelation_order: 108, juz: 28 },
  { number: 65, name_ar: "الطلاق", name_en: "At-Talaq", name_bn: "আত-ত্বালাক্ব", transliteration: "At-Talaq", meaning_bn: "তালাক", ayah_count: 12, revelation_type: "Madani", revelation_order: 99, juz: 28 },
  { number: 66, name_ar: "التحريم", name_en: "At-Tahrim", name_bn: "আত-তাহরিম", transliteration: "At-Tahrim", meaning_bn: "নিষিদ্ধকরণ", ayah_count: 12, revelation_type: "Madani", revelation_order: 107, juz: 28 },
  { number: 67, name_ar: "الملك", name_en: "Al-Mulk", name_bn: "আল-মুলক", transliteration: "Al-Mulk", meaning_bn: "সার্বভৌম কর্তৃত্ব", ayah_count: 30, revelation_type: "Makki", revelation_order: 77, juz: 29 },
  { number: 68, name_ar: "القلم", name_en: "Al-Qalam", name_bn: "আল-কলম", transliteration: "Al-Qalam", meaning_bn: "কলম", ayah_count: 52, revelation_type: "Makki", revelation_order: 2, juz: 29 },
  { number: 69, name_ar: "الحاقة", name_en: "Al-Haqqah", name_bn: "আল-হাক্কাহ", transliteration: "Al-Haqqah", meaning_bn: "সুনিশ্চিত সত্য", ayah_count: 52, revelation_type: "Makki", revelation_order: 78, juz: 29 },
  { number: 70, name_ar: "المعارج", name_en: "Al-Ma'arij", name_bn: "আল-মাআরিজ", transliteration: "Al-Ma'arij", meaning_bn: "উন্নয়নের সোপান", ayah_count: 44, revelation_type: "Makki", revelation_order: 79, juz: 29 },
  { number: 71, name_ar: "نوح", name_en: "Nuh", name_bn: "নূহ", transliteration: "Nuh", meaning_bn: "নূহ (আ.)", ayah_count: 28, revelation_type: "Makki", revelation_order: 71, juz: 29 },
  { number: 72, name_ar: "الجن", name_en: "Al-Jinn", name_bn: "আল-জ্বিন", transliteration: "Al-Jinn", meaning_bn: "জ্বিন", ayah_count: 28, revelation_type: "Makki", revelation_order: 40, juz: 29 },
  { number: 73, name_ar: "المزمل", name_en: "Al-Muzzammil", name_bn: "আল-মুযযাম্মিল", transliteration: "Al-Muzzammil", meaning_bn: "বস্ত্রাচ্ছাদিত", ayah_count: 20, revelation_type: "Makki", revelation_order: 3, juz: 29 },
  { number: 74, name_ar: "المدثر", name_en: "Al-Muddaththir", name_bn: "আল-মুদ্দাসসির", transliteration: "Al-Muddaththir", meaning_bn: "চাদরাবৃত", ayah_count: 56, revelation_type: "Makki", revelation_order: 4, juz: 29 },
  { number: 75, name_ar: "القيامة", name_en: "Al-Qiyamah", name_bn: "আল-ক্বিয়ামাহ", transliteration: "Al-Qiyamah", meaning_bn: "পুনরুত্থান", ayah_count: 40, revelation_type: "Makki", revelation_order: 31, juz: 29 },
  { number: 76, name_ar: "الإنسان", name_en: "Al-Insan", name_bn: "আল-ইনসান", transliteration: "Al-Insan", meaning_bn: "মানবজাতি", ayah_count: 31, revelation_type: "Madani", revelation_order: 98, juz: 29 },
  { number: 77, name_ar: "المرسلات", name_en: "Al-Mursalat", name_bn: "আল-মুরসালাত", transliteration: "Al-Mursalat", meaning_bn: "প্রেরিত বাতাস", ayah_count: 50, revelation_type: "Makki", revelation_order: 33, juz: 29 },
  { number: 78, name_ar: "النبأ", name_en: "An-Naba", name_bn: "আন-নাবা", transliteration: "An-Naba", meaning_bn: "মহা সংবাদ", ayah_count: 40, revelation_type: "Makki", revelation_order: 80, juz: 30 },
  { number: 79, name_ar: "النازعات", name_en: "An-Nazi'at", name_bn: "আন-নাযিআত", transliteration: "An-Nazi'at", meaning_bn: "উৎপাটনকারী", ayah_count: 46, revelation_type: "Makki", revelation_order: 81, juz: 30 },
  { number: 80, name_ar: "عبس", name_en: "'Abasa", name_bn: "আবাসা", transliteration: "'Abasa", meaning_bn: "তিনি ভ্রুকুটি করলেন", ayah_count: 42, revelation_type: "Makki", revelation_order: 24, juz: 30 },
  { number: 81, name_ar: "التكوير", name_en: "At-Takwir", name_bn: "আত-তাকভীর", transliteration: "At-Takwir", meaning_bn: "অন্ধকারাচ্ছন্নকরণ", ayah_count: 29, revelation_type: "Makki", revelation_order: 7, juz: 30 },
  { number: 82, name_ar: "الانفطار", name_en: "Al-Infitar", name_bn: "আল-ইনফিতার", transliteration: "Al-Infitar", meaning_bn: "বিদীর্ণ হওয়া", ayah_count: 19, revelation_type: "Makki", revelation_order: 82, juz: 30 },
  { number: 83, name_ar: "المطففين", name_en: "Al-Mutaffifin", name_bn: "আল-মুতাফফিফিন", transliteration: "Al-Mutaffifin", meaning_bn: "প্রতারকগণ", ayah_count: 36, revelation_type: "Makki", revelation_order: 86, juz: 30 },
  { number: 84, name_ar: "الانشقاق", name_en: "Al-Inshiqaq", name_bn: "আল-ইনশিকাক্ব", transliteration: "Al-Inshiqaq", meaning_bn: "খন্ড-বিখন্ড হওয়া", ayah_count: 25, revelation_type: "Makki", revelation_order: 83, juz: 30 },
  { number: 85, name_ar: "البروج", name_en: "Al-Buruj", name_bn: "আল-বুরূজ", transliteration: "Al-Buruj", meaning_bn: "নক্ষত্রপুঞ্জ", ayah_count: 22, revelation_type: "Makki", revelation_order: 27, juz: 30 },
  { number: 86, name_ar: "الطارق", name_en: "At-Tariq", name_bn: "আত-ত্বারিক্ব", transliteration: "At-Tariq", meaning_bn: "রাতের পথিক / উজ্জ্বল তারা", ayah_count: 17, revelation_type: "Makki", revelation_order: 36, juz: 30 },
  { number: 87, name_ar: "الأعلى", name_en: "Al-A'la", name_bn: "আল-আলা", transliteration: "Al-A'la", meaning_bn: "সর্বোচ্চ", ayah_count: 19, revelation_type: "Makki", revelation_order: 8, juz: 30 },
  { number: 88, name_ar: "الغاشية", name_en: "Al-Ghashiyah", name_bn: "আল-গাশিয়াহ", transliteration: "Al-Ghashiyah", meaning_bn: "আচ্ছন্নকারী বিপদ", ayah_count: 26, revelation_type: "Makki", revelation_order: 68, juz: 30 },
  { number: 89, name_ar: "الفجر", name_en: "Al-Fajr", name_bn: "আল-ফজর", transliteration: "Al-Fajr", meaning_bn: "ভোরবেলা", ayah_count: 30, revelation_type: "Makki", revelation_order: 10, juz: 30 },
  { number: 90, name_ar: "البلد", name_en: "Al-Balad", name_bn: "আল-বালাদ", transliteration: "Al-Balad", meaning_bn: "নগরী", ayah_count: 20, revelation_type: "Makki", revelation_order: 35, juz: 30 },
  { number: 91, name_ar: "الشمس", name_en: "Ash-Shams", name_bn: "আশ-শামস", transliteration: "Ash-Shams", meaning_bn: "সূর্য", ayah_count: 15, revelation_type: "Makki", revelation_order: 26, juz: 30 },
  { number: 92, name_ar: "الليل", name_en: "Al-Layl", name_bn: "আল-লাইল", transliteration: "Al-Layl", meaning_bn: "রাত্রি", ayah_count: 21, revelation_type: "Makki", revelation_order: 9, juz: 30 },
  { number: 93, name_ar: "الضحى", name_en: "Ad-Duha", name_bn: "আদ-দুহা", transliteration: "Ad-Duha", meaning_bn: "পূর্বাহ্নের রোদ", ayah_count: 11, revelation_type: "Makki", revelation_order: 11, juz: 30 },
  { number: 94, name_ar: "الشرح", name_en: "Ash-Sharh", name_bn: "আশ-শারহ", transliteration: "Ash-Sharh", meaning_bn: "বক্ষ প্রশস্তকরণ", ayah_count: 8, revelation_type: "Makki", revelation_order: 12, juz: 30 },
  { number: 95, name_ar: "التين", name_en: "At-Tin", name_bn: "আত-তীন", transliteration: "At-Tin", meaning_bn: "ডুমুর ফল", ayah_count: 8, revelation_type: "Makki", revelation_order: 28, juz: 30 },
  { number: 96, name_ar: "العلق", name_en: "Al-'Alaq", name_bn: "আল-আলাক্ব", transliteration: "Al-'Alaq", meaning_bn: "রক্তপিণ্ড", ayah_count: 19, revelation_type: "Makki", revelation_order: 1, juz: 30 },
  { number: 97, name_ar: "القدر", name_en: "Al-Qadr", name_bn: "আল-ক্বদর", transliteration: "Al-Qadr", meaning_bn: "মহিমান্বিত রাত", ayah_count: 5, revelation_type: "Makki", revelation_order: 25, juz: 30 },
  { number: 98, name_ar: "البينة", name_en: "Al-Bayyinah", name_bn: "আল-বায়্যিনাহ", transliteration: "Al-Bayyinah", meaning_bn: "সুস্পষ্ট প্রমাণ", ayah_count: 8, revelation_type: "Madani", revelation_order: 100, juz: 30 },
  { number: 99, name_ar: "الزلزلة", name_en: "Az-Zalzalah", name_bn: "আয-যালযালাহ", transliteration: "Az-Zalzalah", meaning_bn: "ভূমিকম্প", ayah_count: 8, revelation_type: "Madani", revelation_order: 93, juz: 30 },
  { number: 100, name_ar: "العاديات", name_en: "Al-'Adiyat", name_bn: "আল-আদিয়াত", transliteration: "Al-'Adiyat", meaning_bn: "অভিযানকারী অশ্ব", ayah_count: 11, revelation_type: "Makki", revelation_order: 14, juz: 30 },
  { number: 101, name_ar: "القارعة", name_en: "Al-Qari'ah", name_bn: "আল-ক্বারিয়াহ", transliteration: "Al-Qari'ah", meaning_bn: "মহা দুর্ঘটনা / প্রলয়", ayah_count: 11, revelation_type: "Makki", revelation_order: 30, juz: 30 },
  { number: 102, name_ar: "التكاثر", name_en: "At-Takathur", name_bn: "আত-তাকাসুর", transliteration: "At-Takathur", meaning_bn: "প্রাচুর্যের প্রতিযোগিতা", ayah_count: 8, revelation_type: "Makki", revelation_order: 16, juz: 30 },
  { number: 103, name_ar: "العصر", name_en: "Al-'Asr", name_bn: "আল-আসর", transliteration: "Al-'Asr", meaning_bn: "মহাকাল / সময়", ayah_count: 3, revelation_type: "Makki", revelation_order: 13, juz: 30 },
  { number: 104, name_ar: "الهمزة", name_en: "Al-Humazah", name_bn: "আল-হুমাযাহ", transliteration: "Al-Humazah", meaning_bn: "পরনিন্দুক", ayah_count: 9, revelation_type: "Makki", revelation_order: 32, juz: 30 },
  { number: 105, name_ar: "الفيل", name_en: "Al-Fil", name_bn: "আল-ফীল", transliteration: "Al-Fil", meaning_bn: "হাতি", ayah_count: 5, revelation_type: "Makki", revelation_order: 19, juz: 30 },
  { number: 106, name_ar: "قريش", name_en: "Quraysh", name_bn: "কুরাইশ", transliteration: "Quraysh", meaning_bn: "কুরাইশ বংশ", ayah_count: 4, revelation_type: "Makki", revelation_order: 29, juz: 30 },
  { number: 107, name_ar: "الماعون", name_en: "Al-Ma'un", name_bn: "আল-মাউন", transliteration: "Al-Ma'un", meaning_bn: "নিত্যব্যবহার্য সাহায্য", ayah_count: 7, revelation_type: "Makki", revelation_order: 17, juz: 30 },
  { number: 108, name_ar: "الكوثر", name_en: "Al-Kawthar", name_bn: "আল-কাউসার", transliteration: "Al-Kawthar", meaning_bn: "প্রচুর কল্যাণ", ayah_count: 3, revelation_type: "Makki", revelation_order: 15, juz: 30 },
  { number: 109, name_ar: "الكافرون", name_en: "Al-Kafirun", name_bn: "আল-কাফিরুন", transliteration: "Al-Kafirun", meaning_bn: "অবিশ্বাসীগণ", ayah_count: 6, revelation_type: "Makki", revelation_order: 18, juz: 30 },
  { number: 110, name_ar: "النصر", name_en: "An-Nasr", name_bn: "আন-নাসর", transliteration: "An-Nasr", meaning_bn: "সাহায্য / বিজয়", ayah_count: 3, revelation_type: "Madani", revelation_order: 114, juz: 30 },
  { number: 111, name_ar: "المسد", name_en: "Al-Masad", name_bn: "আল-মাসাদ", transliteration: "Al-Masad", meaning_bn: "খেজুর পাতার পাকানো দড়ি", ayah_count: 5, revelation_type: "Makki", revelation_order: 6, juz: 30 },
  { number: 112, name_ar: "الإخلاص", name_en: "Al-Ikhlas", name_bn: "আল-ইখলাস", transliteration: "Al-Ikhlas", meaning_bn: "একনিষ্ঠতা", ayah_count: 4, revelation_type: "Makki", revelation_order: 22, juz: 30 },
  { number: 113, name_ar: "الفلق", name_en: "Al-Falaq", name_bn: "আল-ফালাক্ব", transliteration: "Al-Falaq", meaning_bn: "ভোরের আলো", ayah_count: 5, revelation_type: "Makki", revelation_order: 20, juz: 30 },
  { number: 114, name_ar: "الناس", name_en: "An-Nas", name_bn: "আন-নাস", transliteration: "An-Nas", meaning_bn: "মানবজাতি", ayah_count: 6, revelation_type: "Makki", revelation_order: 21, juz: 30 }
];

export const POPULAR_STUDY_AYAHS: AyahItem[] = [
  // Surah Al-Fatihah (1)
  { id: "1:1", surah_number: 1, ayah_number: 1, arabic_text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation_bn: "শুরু করছি পরম করুণাময় অসীম দয়ালু আল্লাহর নামে।", juz: 1, page: 1 },
  { id: "1:2", surah_number: 1, ayah_number: 2, arabic_text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation_bn: "সকল প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য।", juz: 1, page: 1 },
  { id: "1:3", surah_number: 1, ayah_number: 3, arabic_text: "الرَّحْمَٰنِ الرَّحِيمِ", translation_bn: "যিনি পরম করুণাময়, অসীম দয়ালু।", juz: 1, page: 1 },
  { id: "1:4", surah_number: 1, ayah_number: 4, arabic_text: "مَالِكِ يَوْمِ الدِّينِ", translation_bn: "যিনি বিচার দিবসের মালিক।", juz: 1, page: 1 },
  { id: "1:5", surah_number: 1, ayah_number: 5, arabic_text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation_bn: "আমরা কেবল আপনারই ইবাদত করি এবং কেবল আপনারই নিকট সাহায্য প্রার্থনা করি।", juz: 1, page: 1 },
  { id: "1:6", surah_number: 1, ayah_number: 6, arabic_text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation_bn: "আমাদেরকে সরল-সঠিক পথ প্রদর্শন করুন।", juz: 1, page: 1 },
  { id: "1:7", surah_number: 1, ayah_number: 7, arabic_text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation_bn: "তাদের পথ, যাদের আপনি অনুগ্রহ দান করেছেন; তাদের পথ নয় যারা ক্রোধে পতিত হয়েছে এবং যারা পথভ্রষ্ট হয়েছে।", juz: 1, page: 1 },

  // Surah Al-Inshirah (94)
  { id: "94:1", surah_number: 94, ayah_number: 1, arabic_text: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", translation_bn: "আমি কি আপনার বক্ষ আপনার জন্য প্রশস্ত করে দেইনি?", juz: 30, page: 596 },
  { id: "94:2", surah_number: 94, ayah_number: 2, arabic_text: "وَوَضَعْنَا عَنكَ وِزْرَكَ", translation_bn: "এবং আপনার থেকে লাঘব করেছি আপনার বোঝা,", juz: 30, page: 596 },
  { id: "94:3", surah_number: 94, ayah_number: 3, arabic_text: "الَّذِي أَنقَضَ ظَهْرَكَ", translation_bn: "যা আপনার পিঠকে নুইয়ে দিয়েছিল।", juz: 30, page: 596 },
  { id: "94:4", surah_number: 94, ayah_number: 4, arabic_text: "وَرَفَعْنَا لَكَ ذِكْرَكَ", translation_bn: "এবং আমি আপনার স্মরণে আপনার মর্যাদাকে সুউচ্চ করেছি।", juz: 30, page: 596 },
  { id: "94:5", surah_number: 94, ayah_number: 5, arabic_text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", translation_bn: "সুতরাং নিশ্চয়ই কষ্টের সাথেই রয়েছে স্বস্তি।", juz: 30, page: 596 },
  { id: "94:6", surah_number: 94, ayah_number: 6, arabic_text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", translation_bn: "নিশ্চয়ই কষ্টের সাথেই রয়েছে স্বস্তি।", juz: 30, page: 596 },
  { id: "94:7", surah_number: 94, ayah_number: 7, arabic_text: "فَإِذَا فَرَغْتَ فَانصَبْ", translation_bn: "অতএব যখন আপনি অবসর পান, তখন ইবাদতের পরিশ্রমে মনোনিবেশ করুন,", juz: 30, page: 596 },
  { id: "94:8", surah_number: 94, ayah_number: 8, arabic_text: "وَإِلَىٰ رَبِّكَ فَارْغَب", translation_bn: "এবং আপনার প্রতিপালকের প্রতি একান্ত আগ্রহী ও মনোযোগী হোন।", juz: 30, page: 596 },

  // Ayatul Kursi (2:255)
  { id: "2:255", surah_number: 2, ayah_number: 255, arabic_text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", translation_bn: "আল্লাহ, তিনি ব্যতীত অন্য কোনো উপাস্য নেই; তিনি চিরঞ্জীব, সর্বসত্তার ধারক ও সংরক্ষক। তন্দ্রা বা নিদ্রা তাঁকে স্পর্শ করে না। আসমান ও যমীনে যা কিছু রয়েছে সবই তাঁর। কে আছে যে তাঁর অনুমতি ছাড়া তাঁর নিকট সুপারিশ করবে? তাদের সম্মুখে ও পশ্চাতে যা কিছু রয়েছে তা তিনি জানেন। তাঁর জ্ঞানের কোনো অংশই তারা আয়ত্ত করতে পারে না, কেবল যতটুকু তিনি ইচ্ছা করেন। তাঁর সিংহাসন আসমান ও যমীনব্যাপী পরিব্যাপ্ত। আর এদের রক্ষণাবেক্ষণ তাঁকে বিন্দুমাত্র ক্লান্ত করে না। তিনি পরম সমুন্নত, মহামহিম।", juz: 3, page: 42 },

  // Surah Al-Baqarah Last Two Verses (2:285-286)
  { id: "2:285", surah_number: 2, ayah_number: 285, arabic_text: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ", translation_bn: "রসূল তাঁর প্রতিপালকের পক্ষ থেকে যা তাঁর প্রতি অবতীর্ণ হয়েছে তাতে বিশ্বাস স্থাপন করেছেন এবং মুমিনগণও। প্রত্যেকেই আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ এবং তাঁর রসূলগণের প্রতি বিশ্বাস স্থাপন করেছে। তারা বলে: আমরা তাঁর রসূলগণের কারো মধ্যে পার্থক্য করি না। এবং তারা বলে: আমরা শুনেছি এবং আনুগত্য করেছি; হে আমাদের প্রতিপালক! আমরা আপনার ক্ষমা প্রার্থনা করি, আর আপনারই নিকট প্রত্যাবর্তনস্থল।", juz: 3, page: 49 },
  { id: "2:286", surah_number: 2, ayah_number: 286, arabic_text: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", translation_bn: "আল্লাহ কোনো আত্মাকে তার সামর্থ্যের অতিরিক্ত দায়িত্ব চাপিয়ে দেন না। সে যা ভালো অর্জন করেছে তা তারই জন্য এবং সে যা মন্দ কামাই করেছে তাও তার উপর বর্তাবে। হে আমাদের প্রতিপালক! যদি আমরা ভুলে যাই কিংবা ভুল করে ফেলি তবে আমাদের পাকড়াও করবেন না। হে আমাদের প্রতিপালক! আমাদের পূর্ববর্তীদের উপর যেমন গুরুভার অর্পণ করেছিলেন আমাদের উপর তেমন বোঝা চাপিয়ে দেবেন না। হে আমাদের প্রতিপালক! এমন কোনো বোঝা আমাদের উপর চাপাবেন না যা বহন করার শক্তি আমাদের নেই। আমাদের পাপ মার্জনা করুন, আমাদের ক্ষমা করুন এবং আমাদের প্রতি দয়া করুন। আপনিই আমাদের অভিভাবক; অতএব অবিশ্বাসী সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করুন।", juz: 3, page: 49 },

  // Surah Al-Asr (103)
  { id: "103:1", surah_number: 103, ayah_number: 1, arabic_text: "وَالْعَصْرِ", translation_bn: "মহাকালের শপথ,", juz: 30, page: 601 },
  { id: "103:2", surah_number: 103, ayah_number: 2, arabic_text: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", translation_bn: "নিশ্চয়ই মানুষ মহা ক্ষতির মধ্যে নিমজ্জিত,", juz: 30, page: 601 },
  { id: "103:3", surah_number: 103, ayah_number: 3, arabic_text: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", translation_bn: "তারা ব্যতীত যারা ঈমান এনেছে, সৎকাজ করেছে এবং পরস্পরকে সত্যের উপদেশ দিয়েছে ও পরস্পরকে ধৈর্যের উপদেশ দিয়েছে।", juz: 30, page: 601 },

  // Surah Al-Ikhlas (112)
  { id: "112:1", surah_number: 112, ayah_number: 1, arabic_text: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation_bn: "বলুন: তিনিই আল্লাহ, একক ও অদ্বিতীয়।", juz: 30, page: 604 },
  { id: "112:2", surah_number: 112, ayah_number: 2, arabic_text: "اللَّهُ الصَّمَدُ", translation_bn: "আল্লাহ কারো মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী।", juz: 30, page: 604 },
  { id: "112:3", surah_number: 112, ayah_number: 3, arabic_text: "لَمْ يَلِدْ وَلَمْ يُولَدْ", translation_bn: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি,", juz: 30, page: 604 },
  { id: "112:4", surah_number: 112, ayah_number: 4, arabic_text: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", translation_bn: "এবং তাঁর সমতুল্য কেউই নেই।", juz: 30, page: 604 },

  // Surah Al-Falaq (113)
  { id: "113:1", surah_number: 113, ayah_number: 1, arabic_text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", translation_bn: "বলুন: আমি আশ্রয় প্রার্থনা করছি ভোরের প্রতিপালকের নিকট,", juz: 30, page: 604 },
  { id: "113:2", surah_number: 113, ayah_number: 2, arabic_text: "مِن شَرِّ مَا خَلَقَ", translation_bn: "তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে,", juz: 30, page: 604 },
  { id: "113:3", surah_number: 113, ayah_number: 3, arabic_text: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", translation_bn: "এবং অন্ধকার রাতের অনিষ্ট থেকে যখন তা সমাগত হয়,", juz: 30, page: 604 },
  { id: "113:4", surah_number: 113, ayah_number: 4, arabic_text: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", translation_bn: "এবং গ্রন্থিতে ফুঁৎকার দানকারী জাদুকরিণীদের অনিষ্ট থেকে,", juz: 30, page: 604 },
  { id: "113:5", surah_number: 113, ayah_number: 5, arabic_text: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", translation_bn: "এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।", juz: 30, page: 604 },

  // Surah An-Nas (114)
  { id: "114:1", surah_number: 114, ayah_number: 1, arabic_text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", translation_bn: "বলুন: আমি আশ্রয় প্রার্থনা করছি মানুষের প্রতিপালকের নিকট,", juz: 30, page: 604 },
  { id: "114:2", surah_number: 114, ayah_number: 2, arabic_text: "مَلِكِ النَّاسِ", translation_bn: "মানুষের অধিপতির নিকট,", juz: 30, page: 604 },
  { id: "114:3", surah_number: 114, ayah_number: 3, arabic_text: "إِلَٰهِ النَّاسِ", translation_bn: "মানুষের প্রকৃত উপাস্যের নিকট,", juz: 30, page: 604 },
  { id: "114:4", surah_number: 114, ayah_number: 4, arabic_text: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", translation_bn: "গোপনে কুমন্ত্রণাদাতার অনিষ্ট থেকে যে পিছু হটে যায়,", juz: 30, page: 604 },
  { id: "114:5", surah_number: 114, ayah_number: 5, arabic_text: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", translation_bn: "যে মানুষের অন্তরে কুমন্ত্রণা দেয়,", juz: 30, page: 604 },
  { id: "114:6", surah_number: 114, ayah_number: 6, arabic_text: "مِنَ الْجِنَّةِ وَالنَّاسِ", translation_bn: "জ্বিন ও মানুষের মধ্য থেকে।", juz: 30, page: 604 },

  // Surah Al-Kawthar (108)
  { id: "108:1", surah_number: 108, ayah_number: 1, arabic_text: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", translation_bn: "নিশ্চয়ই আমি আপনাকে কাউসার (প্রচুর কল্যাণ) দান করেছি।", juz: 30, page: 602 },
  { id: "108:2", surah_number: 108, ayah_number: 2, arabic_text: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", translation_bn: "অতএব আপনার প্রতিপালকের উদ্দেশে সালাত আদায় করুন এবং কুরবানী করুন।", juz: 30, page: 602 },
  { id: "108:3", surah_number: 108, ayah_number: 3, arabic_text: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", translation_bn: "নিশ্চয়ই আপনার শত্রুই নির্বংশ, শিকড়হীন।", juz: 30, page: 602 },

  // Surah Al-Mulk (67:1-3)
  { id: "67:1", surah_number: 67, ayah_number: 1, arabic_text: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation_bn: "বরকতময় তিনি যাঁর হাতে সমগ্র কর্তৃত্ব এবং তিনি সকল কিছুর উপর পূর্ণ ক্ষমতাবান।", juz: 29, page: 562 },
  { id: "67:2", surah_number: 67, ayah_number: 2, arabic_text: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ", translation_bn: "যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন, তোমাদের পরীক্ষা করার জন্য যে কে কর্মে তোমাদের মধ্যে উত্তম? আর তিনি মহা পরাক্রমশালী, পরম ক্ষমাশীল।", juz: 29, page: 562 },

  // Surah Ad-Duha (93:1-5)
  { id: "93:1", surah_number: 93, ayah_number: 1, arabic_text: "وَالضُّحَىٰ", translation_bn: "শপথ পূর্বাহ্নের রৌদ্রের,", juz: 30, page: 596 },
  { id: "93:2", surah_number: 93, ayah_number: 2, arabic_text: "وَاللَّيْلِ إِذَا سَجَىٰ", translation_bn: "শপথ রজনীর যখন তা নিঝুম ও অন্ধকারাচ্ছন্ন হয়,", juz: 30, page: 596 },
  { id: "93:3", surah_number: 93, ayah_number: 3, arabic_text: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", translation_bn: "আপনার প্রতিপালক আপনাকে পরিত্যাগ করেননি এবং অপ্রসন্নও হননি।", juz: 30, page: 596 },
  { id: "93:4", surah_number: 93, ayah_number: 4, arabic_text: "وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ", translation_bn: "আর নিশ্চয়ই আপনার জন্য পরকাল ইহকাল অপেক্ষা বহুগুণে উত্তম।", juz: 30, page: 596 },
  { id: "93:5", surah_number: 93, ayah_number: 5, arabic_text: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", translation_bn: "আর অচিরেই আপনার প্রতিপালক আপনাকে এতো দান করবেন যে আপনি সন্তুষ্ট হয়ে যাবেন।", juz: 30, page: 596 },

  // Surah Al-Alaq (96:1-5)
  { id: "96:1", surah_number: 96, ayah_number: 1, arabic_text: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", translation_bn: "পাঠ করুন আপনার প্রতিপালকের নামে যিনি সৃষ্টি করেছেন,", juz: 30, page: 597 },
  { id: "96:2", surah_number: 96, ayah_number: 2, arabic_text: "خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ", translation_bn: "সৃষ্টি করেছেন মানুষকে রক্তপিণ্ড থেকে।", juz: 30, page: 597 },
  { id: "96:3", surah_number: 96, ayah_number: 3, arabic_text: "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ", translation_bn: "পাঠ করুন, আর আপনার প্রতিপালক পরম মহিমান্বিত,", juz: 30, page: 597 },
  { id: "96:4", surah_number: 96, ayah_number: 4, arabic_text: "الَّذِي عَلَّمَ بِالْقَلَمِ", translation_bn: "যিনি কলমের সাহায্যে শিক্ষা দান করেছেন,", juz: 30, page: 597 },
  { id: "96:5", surah_number: 96, ayah_number: 5, arabic_text: "عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ", translation_bn: "শিক্ষা দিয়েছেন মানুষকে যা সে জানত না।", juz: 30, page: 597 },

  // Surah Al-Qadr (97:1-5)
  { id: "97:1", surah_number: 97, ayah_number: 1, arabic_text: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", translation_bn: "নিশ্চয়ই আমি একে কদরের মহিমান্বিত রজনীতে অবতীর্ণ করেছি।", juz: 30, page: 598 },
  { id: "97:2", surah_number: 97, ayah_number: 2, arabic_text: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ", translation_bn: "আর আপনি কি জানেন কদরের রাত কী?", juz: 30, page: 598 },
  { id: "97:3", surah_number: 97, ayah_number: 3, arabic_text: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", translation_bn: "কদরের রাত হাজার মাসের চেয়েও শ্রেষ্ঠ।", juz: 30, page: 598 },
  { id: "97:4", surah_number: 97, ayah_number: 4, arabic_text: "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ", translation_bn: "সে রাতে ফেরেশতাগণ এবং রূহ (জিবরীল) তাদের প্রতিপালকের অনুমতিক্রমে প্রত্যেক কল্যাণময় কাজের জন্য অবতরণ করেন।", juz: 30, page: 598 },
  { id: "97:5", surah_number: 97, ayah_number: 5, arabic_text: "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ", translation_bn: "শান্তিময় সেই রাত, যা ফজর উদয় হওয়া পর্যন্ত অব্যাহত থাকে।", juz: 30, page: 598 }
];

/**
 * Remove tashkeel (diacritics), normalize alif, ya, ta marbuta for robust fuzzy matching
 */
export function normalizeArabic(text: string): string {
  if (!text) return '';
  return text
    // remove diacritics / harakat
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    // normalize alifs: أ إ آ -> ا
    .replace(/[أإآٱ]/g, 'ا')
    // normalize ya: ى -> ي
    .replace(/ى/g, 'ي')
    // normalize ta marbuta: ة -> ه (or vice versa for search)
    .replace(/ة/g, 'ه')
    // normalize spaces
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Find exact or best match in our Quran database
 */
export function findMatchingAyah(text: string): AyahItem | null {
  if (!text || text.trim().length === 0) return null;

  const normalizedInput = normalizeArabic(text);
  if (normalizedInput.length < 3) return null;

  // 1. Try exact normalized match
  for (const ayah of POPULAR_STUDY_AYAHS) {
    const normAyah = normalizeArabic(ayah.arabic_text);
    if (normAyah === normalizedInput) {
      return ayah;
    }
  }

  // 2. Try substring match (e.g. user pasted a significant phrase or half ayah)
  for (const ayah of POPULAR_STUDY_AYAHS) {
    const normAyah = normalizeArabic(ayah.arabic_text);
    if (normAyah.includes(normalizedInput) || normalizedInput.includes(normAyah)) {
      return ayah;
    }
  }

  return null;
}

export function getSurahByNumber(num: number): SurahMeta | undefined {
  return SURAH_LIST.find((s) => s.number === num);
}

export function getSurahAyahs(surahNumber: number): AyahItem[] {
  return POPULAR_STUDY_AYAHS.filter((a) => a.surah_number === surahNumber);
}
