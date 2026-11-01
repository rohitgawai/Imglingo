export interface OcrLanguage {
  code: string;
  name: string;
  nativeName: string;
  script?: string;
  popular?: boolean;
}

export const POPULAR_LANGUAGES: OcrLanguage[] = [
  { code: 'auto', name: 'Auto-Detect', nativeName: '✨ Auto-Detect (100+ Languages)', popular: true },
  { code: 'eng', name: 'English', nativeName: 'English', script: 'Latin', popular: true },
  { code: 'hin', name: 'Hindi', nativeName: 'हिंदी', script: 'Devanagari', popular: true },
  { code: 'mar', name: 'Marathi', nativeName: 'मराठी', script: 'Devanagari', popular: true },
  { code: 'guj', name: 'Gujarati', nativeName: 'ગુજરાતી', script: 'Gujarati', popular: true },
  { code: 'tam', name: 'Tamil', nativeName: 'தமிழ்', script: 'Tamil', popular: true },
  { code: 'tel', name: 'Telugu', nativeName: 'తెలుగు', script: 'Telugu', popular: true },
  { code: 'ben', name: 'Bengali', nativeName: 'বাংলা', script: 'Bengali', popular: true },
  { code: 'ara', name: 'Arabic', nativeName: 'العربية', script: 'Arabic', popular: true },
  { code: 'jpn', name: 'Japanese', nativeName: '日本語', script: 'Japanese', popular: true },
  { code: 'chi_sim', name: 'Chinese (Simplified)', nativeName: '简体中文', script: 'Han', popular: true },
  { code: 'chi_tra', name: 'Chinese (Traditional)', nativeName: '繁體中文', script: 'Han', popular: true },
  { code: 'kor', name: 'Korean', nativeName: '한국어', script: 'Hangul', popular: true },
  { code: 'rus', name: 'Russian', nativeName: 'Русский', script: 'Cyrillic', popular: true },
  { code: 'spa', name: 'Spanish', nativeName: 'Español', script: 'Latin', popular: true },
  { code: 'por', name: 'Portuguese', nativeName: 'Português', script: 'Latin', popular: true },
  { code: 'fra', name: 'French', nativeName: 'Français', script: 'Latin', popular: true },
  { code: 'deu', name: 'German', nativeName: 'Deutsch', script: 'Latin', popular: true },
  { code: 'ita', name: 'Italian', nativeName: 'Italiano', script: 'Latin', popular: true },
  { code: 'kan', name: 'Kannada', nativeName: 'ಕನ್ನಡ', script: 'Kannada', popular: true },
  { code: 'mal', name: 'Malayalam', nativeName: 'മലയാളം', script: 'Malayalam', popular: true },
  { code: 'pan', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', popular: true },
  { code: 'urd', name: 'Urdu', nativeName: 'اردو', script: 'Arabic', popular: true },
  { code: 'nep', name: 'Nepali', nativeName: 'नेपाली', script: 'Devanagari', popular: true },
  { code: 'tha', name: 'Thai', nativeName: 'ไทย', script: 'Thai', popular: true },
  { code: 'vie', name: 'Vietnamese', nativeName: 'Tiếng Việt', script: 'Latin', popular: true },
];

export const ALL_OCR_LANGUAGES: OcrLanguage[] = [
  { code: 'auto', name: 'Auto-Detect', nativeName: '✨ Auto-Detect (100+ Languages)' },
  { code: 'eng', name: 'English', nativeName: 'English' },
  { code: 'hin', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'mar', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'guj', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'tam', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'tel', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ben', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'ara', name: 'Arabic', nativeName: 'العربية' },
  { code: 'jpn', name: 'Japanese', nativeName: '日本語' },
  { code: 'chi_sim', name: 'Chinese (Simplified)', nativeName: '简体中文' },
  { code: 'chi_tra', name: 'Chinese (Traditional)', nativeName: '繁體中文' },
  { code: 'kor', name: 'Korean', nativeName: '한국어' },
  { code: 'rus', name: 'Russian', nativeName: 'Русский' },
  { code: 'spa', name: 'Spanish', nativeName: 'Español' },
  { code: 'por', name: 'Portuguese', nativeName: 'Português' },
  { code: 'fra', name: 'French', nativeName: 'Français' },
  { code: 'deu', name: 'German', nativeName: 'Deutsch' },
  { code: 'ita', name: 'Italian', nativeName: 'Italiano' },
  { code: 'kan', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'mal', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pan', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'urd', name: 'Urdu', nativeName: 'اردو' },
  { code: 'nep', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'san', name: 'Sanskrit', nativeName: 'संस्कृतम्' },
  { code: 'tha', name: 'Thai', nativeName: 'ไทย' },
  { code: 'vie', name: 'Vietnamese', nativeName: 'Tiếng Việt' },
  { code: 'ind', name: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'msa', name: 'Malay', nativeName: 'Bahasa Melayu' },
  { code: 'tur', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'nld', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'pol', name: 'Polish', nativeName: 'Polski' },
  { code: 'ukr', name: 'Ukrainian', nativeName: 'Українська' },
  { code: 'ces', name: 'Czech', nativeName: 'Čeština' },
  { code: 'ell', name: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'heb', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'swe', name: 'Swedish', nativeName: 'Svenska' },
  { code: 'nor', name: 'Norwegian', nativeName: 'Norsk' },
  { code: 'dan', name: 'Danish', nativeName: 'Dansk' },
  { code: 'fin', name: 'Finnish', nativeName: 'Suomi' },
  { code: 'hun', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'ron', name: 'Romanian', nativeName: 'Română' },
  { code: 'fas', name: 'Persian (Farsi)', nativeName: 'فارسی' },
  { code: 'afr', name: 'Afrikaans', nativeName: 'Afrikaans' },
  { code: 'sqi', name: 'Albanian', nativeName: 'Shqip' },
  { code: 'amh', name: 'Amharic', nativeName: 'አማርኛ' },
  { code: 'asm', name: 'Assamese', nativeName: 'অসমীয়া' },
  { code: 'aze', name: 'Azerbaijani', nativeName: 'Azərbaycan' },
  { code: 'eus', name: 'Basque', nativeName: 'Euskara' },
  { code: 'bel', name: 'Belarusian', nativeName: 'Беларуская' },
  { code: 'bod', name: 'Tibetan', nativeName: 'བོད་སྐད་' },
  { code: 'bos', name: 'Bosnian', nativeName: 'Bosanski' },
  { code: 'bul', name: 'Bulgarian', nativeName: 'Български' },
  { code: 'mya', name: 'Burmese', nativeName: 'မြန်မာဘာသာ' },
  { code: 'cat', name: 'Catalan', nativeName: 'Català' },
  { code: 'ceb', name: 'Cebuano', nativeName: 'Cebuano' },
  { code: 'chr', name: 'Cherokee', nativeName: 'ᏣᎳᎩ' },
  { code: 'hrv', name: 'Croatian', nativeName: 'Hrvatski' },
  { code: 'dzo', name: 'Dzongkha', nativeName: 'རྫོང་ཁ' },
  { code: 'epo', name: 'Esperanto', nativeName: 'Esperanto' },
  { code: 'est', name: 'Estonian', nativeName: 'Eesti' },
  { code: 'fil', name: 'Filipino (Tagalog)', nativeName: 'Tagalog' },
  { code: 'glg', name: 'Galician', nativeName: 'Galego' },
  { code: 'kat', name: 'Georgian', nativeName: 'ქართული' },
  { code: 'hat', name: 'Haitian Creole', nativeName: 'Kreyòl Ayisyen' },
  { code: 'isl', name: 'Icelandic', nativeName: 'Íslenska' },
  { code: 'gle', name: 'Irish', nativeName: 'Gaeilge' },
  { code: 'jav', name: 'Javanese', nativeName: 'Basa Jawa' },
  { code: 'kaz', name: 'Kazakh', nativeName: 'Қазақша' },
  { code: 'khm', name: 'Khmer', nativeName: 'ខ្មែរ' },
  { code: 'kir', name: 'Kyrgyz', nativeName: 'Кыргызча' },
  { code: 'kur', name: 'Kurdish', nativeName: 'Kurdî' },
  { code: 'lao', name: 'Lao', nativeName: 'ລາວ' },
  { code: 'lat', name: 'Latin', nativeName: 'Latina' },
  { code: 'lav', name: 'Latvian', nativeName: 'Latviešu' },
  { code: 'lit', name: 'Lithuanian', nativeName: 'Lietuvių' },
  { code: 'mkd', name: 'Macedonian', nativeName: 'Македонски' },
  { code: 'mlt', name: 'Maltese', nativeName: 'Malti' },
  { code: 'mon', name: 'Mongolian', nativeName: 'Монгол' },
  { code: 'mri', name: 'Maori', nativeName: 'Māori' },
  { code: 'ori', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'pus', name: 'Pashto', nativeName: 'پښتو' },
  { code: 'sin', name: 'Sinhala', nativeName: 'සිංහල' },
  { code: 'slk', name: 'Slovak', nativeName: 'Slovenčina' },
  { code: 'slv', name: 'Slovenian', nativeName: 'Slovenščina' },
  { code: 'srp', name: 'Serbian', nativeName: 'Српски' },
  { code: 'sun', name: 'Sundanese', nativeName: 'Basa Sunda' },
  { code: 'swa', name: 'Swahili', nativeName: 'Kiswahili' },
  { code: 'syr', name: 'Syriac', nativeName: 'ܣܘܪܝܝܐ' },
  { code: 'tgk', name: 'Tajik', nativeName: 'Тоҷикӣ' },
  { code: 'tir', name: 'Tigrinya', nativeName: 'ትግርኛ' },
  { code: 'uig', name: 'Uyghur', nativeName: 'ئۇيغۇرچە' },
  { code: 'uzb', name: 'Uzbek', nativeName: 'Oʻzbekcha' },
  { code: 'cym', name: 'Welsh', nativeName: 'Cymraeg' },
  { code: 'yid', name: 'Yiddish', nativeName: 'ייִדיש' },
  { code: 'yor', name: 'Yoruba', nativeName: 'Yorùbá' },
];

/**
 * Returns optimized Tesseract multi-language parameter string for high-precision extraction
 */
export function getLanguageWorkerParam(code: string): string {
  switch (code) {
    case 'hin':
    case 'mar':
    case 'nep':
    case 'san':
      return 'mar+hin+eng';
    case 'guj':
      return 'guj+eng';
    case 'tam':
      return 'tam+eng';
    case 'tel':
      return 'tel+eng';
    case 'ben':
    case 'asm':
      return 'ben+eng';
    case 'ara':
    case 'urd':
    case 'fas':
    case 'pus':
    case 'uig':
      return 'ara+eng';
    case 'jpn':
      return 'jpn+eng';
    case 'chi_sim':
      return 'chi_sim+chi_tra+eng';
    case 'chi_tra':
      return 'chi_tra+chi_sim+eng';
    case 'kor':
      return 'kor+eng';
    case 'rus':
    case 'ukr':
    case 'bel':
    case 'bul':
    case 'srp':
    case 'kaz':
      return 'rus+eng';
    case 'kan':
      return 'kan+eng';
    case 'mal':
      return 'mal+eng';
    case 'pan':
      return 'pan+eng';
    case 'tha':
      return 'tha+eng';
    case 'vie':
      return 'vie+eng';
    case 'ell':
      return 'ell+eng';
    case 'heb':
      return 'heb+eng';
    case 'spa':
    case 'por':
    case 'fra':
    case 'deu':
    case 'ita':
    case 'nld':
    case 'pol':
    case 'swe':
    case 'dan':
    case 'nor':
    case 'fin':
    case 'ces':
    case 'ron':
    case 'tur':
    case 'ind':
    case 'msa':
    case 'fil':
      return `${code}+eng`;
    default:
      return code ? `${code}+eng` : 'spa+por+fra+deu+eng';
  }
}

export interface DetectedScriptResult {
  name: string;
  code: string;
  lang: string;
  score?: number;
}

/**
 * 11-script automatic classifier that evaluates Unicode character distributions
 */
export function classifyScriptFromProbe(text: string): DetectedScriptResult {
  const arabic = (text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g) || []).length;
  const tamil = (text.match(/[\u0B80-\u0BFF]/g) || []).length;
  const telugu = (text.match(/[\u0C00-\u0C7F]/g) || []).length;
  const bengali = (text.match(/[\u0980-\u09FF]/g) || []).length;
  const devanagari = (text.match(/[\u0900-\u097F]/g) || []).length;
  const gujarati = (text.match(/[\u0A80-\u0AFF]/g) || []).length;
  const hiragana = (text.match(/[\u3040-\u309F]/g) || []).length;
  const katakana = (text.match(/[\u30A0-\u30FF\uFF65-\uFF9F]/g) || []).length;
  const japaneseKana = hiragana + katakana;
  const cjkHan = (text.match(/[\u4E00-\u9FFF]/g) || []).length;
  const korean = (text.match(/[\uAC00-\uD7AF\u1100-\u11FF]/g) || []).length;
  const cyrillic = (text.match(/[\u0400-\u04FF]/g) || []).length;
  const kannada = (text.match(/[\u0C80-\u0CFF]/g) || []).length;
  const malayalam = (text.match(/[\u0D00-\u0D7F]/g) || []).length;
  const thai = (text.match(/[\u0E00-\u0E7F]/g) || []).length;
  const greek = (text.match(/[\u0370-\u03FF]/g) || []).length;
  const hebrew = (text.match(/[\u0590-\u05FF]/g) || []).length;
  const latin = (text.match(/[A-Za-z]/g) || []).length;

  // Japanese check:
  // 1. Any Hiragana present (Hiragana is 100% unique to Japanese - never exists in Chinese)
  // 2. Multiple Katakana or Katakana punctuation (e.g. ーー)
  // 3. Kana present with CJK Hanzi
  const isJapanese = (hiragana >= 1) ||
                     (japaneseKana >= 2) ||
                     (katakana >= 1 && latin < 20);
  const jpnScore = isJapanese ? (japaneseKana * 25 + cjkHan * 12 + 50) : 0;

  // Chinese check: dominant Hanzi without Japanese Kana
  const isChinese = (cjkHan >= 3 && !isJapanese);
  const chiScore = isChinese ? (cjkHan * 15 + 50) : 0;

  // Arabic check: clear cluster of Arabic glyphs
  const isArabic = (cjkHan < 2 && hiragana === 0) && (
    (arabic >= 12 && arabic > tamil && arabic > devanagari && arabic > gujarati) ||
    (arabic >= 6 && arabic > tamil && arabic > devanagari && arabic > gujarati && arabic > (cyrillic * 2)) ||
    (arabic >= 4 && latin < 12)
  );
  const araScore = isArabic ? (arabic * 12 + 40) : 0;

  const candidates: DetectedScriptResult[] = [
    { name: 'Japanese (日本語)', code: 'jpn', lang: 'jpn+eng', score: jpnScore },
    { name: 'Chinese (中文)', code: 'chi_sim', lang: 'chi_sim+chi_tra+eng', score: chiScore },
    { name: 'Arabic (العربية)', code: 'ara', lang: 'ara+eng', score: araScore },
    { name: 'Tamil (தமிழ்)', code: 'tam', lang: 'tam+eng', score: tamil >= 18 ? (tamil * 4 + 40) : 0 },
    { name: 'Telugu (తెలుగు)', code: 'tel', lang: 'tel+eng', score: telugu >= 10 ? (telugu * 4 + 40) : 0 },
    { name: 'Bengali (বাংলা)', code: 'ben', lang: 'ben+eng', score: bengali >= 10 ? (bengali * 4 + 40) : 0 },
    { name: 'Korean (한국어)', code: 'kor', lang: 'kor+eng', score: korean >= 3 ? (korean * 8 + 40) : 0 },
    { name: 'Gujarati (ગુજરાતી)', code: 'guj', lang: 'guj+eng', score: gujarati >= 12 ? (gujarati * 4 + 40) : 0 },
    { name: 'Marathi / Hindi (मराठी / हिंदी)', code: 'mar', lang: 'mar+hin+eng', score: devanagari >= 12 ? (devanagari * 4 + 40) : 0 },
    { name: 'Russian (Русский)', code: 'rus', lang: 'rus+eng', score: (cyrillic >= 8 && cyrillic > devanagari) ? (cyrillic * 4 + 40) : 0 },
    { name: 'Kannada (ಕನ್ನಡ)', code: 'kan', lang: 'kan+eng', score: kannada >= 10 ? (kannada * 4 + 40) : 0 },
    { name: 'Malayalam (മലയാളം)', code: 'mal', lang: 'mal+eng', score: malayalam >= 10 ? (malayalam * 4 + 40) : 0 },
    { name: 'Thai (ไทย)', code: 'tha', lang: 'tha+eng', score: thai >= 8 ? (thai * 4 + 40) : 0 },
    { name: 'Greek (Ελληνικά)', code: 'ell', lang: 'ell+eng', score: greek >= 8 ? (greek * 4 + 40) : 0 },
    { name: 'Hebrew (עברית)', code: 'heb', lang: 'heb+eng', score: hebrew >= 8 ? (hebrew * 4 + 40) : 0 },
  ];

  candidates.sort((a, b) => (b.score || 0) - (a.score || 0));
  if ((candidates[0].score || 0) > 0) return candidates[0];
  return { name: 'English / Multilingual', code: 'eng', lang: 'spa+por+fra+deu+eng', score: 0 };
}
