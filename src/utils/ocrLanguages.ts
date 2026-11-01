export interface OcrLanguage {
  code: string;
  name: string;
  nativeName: string;
  script?: string;
  popular?: boolean;
}

export const POPULAR_LANGUAGES: OcrLanguage[] = [
  { code: 'auto', name: 'Auto-Detect', nativeName: '✨ Auto-Detect', popular: true },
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
  { code: 'tur', name: 'Turkish', nativeName: 'Türkçe', script: 'Latin', popular: true },
  { code: 'ind', name: 'Indonesian', nativeName: 'Bahasa Indonesia', script: 'Latin', popular: true },
  { code: 'nld', name: 'Dutch', nativeName: 'Nederlands', script: 'Latin', popular: true },
];

export const ALL_OCR_LANGUAGES: OcrLanguage[] = [
  { code: 'auto', name: 'Auto-Detect', nativeName: '✨ Auto-Detect' },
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
      return 'hin';
    case 'guj':
      return 'guj';
    case 'tam':
      return 'tam';
    case 'tel':
      return 'tel';
    case 'ben':
    case 'asm':
      return 'ben';
    case 'ara':
    case 'urd':
    case 'fas':
    case 'pus':
    case 'uig':
      return 'ara';
    case 'jpn':
      return 'jpn';
    case 'chi_sim':
      return 'chi_sim';
    case 'chi_tra':
      return 'chi_tra';
    case 'kor':
      return 'kor';
    case 'rus':
    case 'ukr':
    case 'bel':
    case 'bul':
    case 'srp':
    case 'kaz':
      return 'rus';
    case 'kan':
      return 'kan';
    case 'mal':
      return 'mal';
    case 'pan':
      return 'pan';
    case 'tha':
      return 'tha';
    case 'vie':
      return 'vie';
    case 'ell':
      return 'ell';
    case 'heb':
      return 'heb';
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
      return code || 'eng';
    default:
      return code || 'eng';
  }
}

export interface DetectedScriptResult {
  name: string;
  code: string;
  lang: string;
  score?: number;
}

/**
 * Advanced multi-script & language automatic classifier that evaluates Unicode
 * distributions, unique script markers, and Latin language lexical characteristics.
 */
export function classifyScriptFromProbe(text: string): DetectedScriptResult {
  if (!text || !text.trim()) {
    return { name: 'English', code: 'eng', lang: 'spa+por+fra+deu+eng', score: 0 };
  }

  const clean = text.trim();

  // Unicode Script Character Counts
  const arabic = (clean.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g) || []).length;
  const tamil = (clean.match(/[\u0B80-\u0BFF]/g) || []).length;
  const telugu = (clean.match(/[\u0C00-\u0C7F]/g) || []).length;
  const bengali = (clean.match(/[\u0980-\u09FF]/g) || []).length;
  const devanagari = (clean.match(/[\u0900-\u097F]/g) || []).length;
  const gujarati = (clean.match(/[\u0A80-\u0AFF]/g) || []).length;
  const gurmukhi = (clean.match(/[\u0A00-\u0A7F]/g) || []).length;
  const hiragana = (clean.match(/[\u3040-\u309F]/g) || []).length;
  const katakana = (clean.match(/[\u30A0-\u30FF\uFF65-\uFF9F]/g) || []).length;
  const japaneseKana = hiragana + katakana;
  const cjkHan = (clean.match(/[\u4E00-\u9FFF]/g) || []).length;
  const korean = (clean.match(/[\uAC00-\uD7AF\u1100-\u11FF]/g) || []).length;
  const cyrillic = (clean.match(/[\u0400-\u04FF]/g) || []).length;
  const kannada = (clean.match(/[\u0C80-\u0CFF]/g) || []).length;
  const malayalam = (clean.match(/[\u0D00-\u0D7F]/g) || []).length;
  const thai = (clean.match(/[\u0E00-\u0E7F]/g) || []).length;
  const greek = (clean.match(/[\u0370-\u03FF]/g) || []).length;
  const hebrew = (clean.match(/[\u0590-\u05FF]/g) || []).length;
  const latin = (clean.match(/[A-Za-z]/g) || []).length;

  // Minimum character threshold for non-Latin scripts to prevent comic halftones/screentones from triggering false positives
  const minIndicThreshold = Math.max(4, Math.round(latin * 0.45));

  // 1. Devanagari (Hindi / Marathi / Sanskrit / Nepali)
  const devScore = (devanagari >= minIndicThreshold && devanagari > (japaneseKana + cjkHan)) ? (devanagari * 20 + 100) : 0;

  // 2. Japanese check: Genuine Kana or Kana+Hanzi
  const jpnScore = (japaneseKana >= 2 && (japaneseKana + cjkHan) > devanagari && (japaneseKana + cjkHan) >= Math.round(latin * 0.3)) ? (japaneseKana * 25 + cjkHan * 15 + 100) : 0;

  // 3. Korean Hangul check
  const korScore = (korean >= 2 && korean > devanagari && korean >= Math.round(latin * 0.3)) ? (korean * 25 + 100) : 0;

  // 4. Chinese check: Hanzi without Kana, dominating Devanagari
  const chiScore = (cjkHan >= 4 && japaneseKana === 0 && cjkHan > devanagari && cjkHan >= Math.round(latin * 0.45)) ? (cjkHan * 20 + 100) : 0;

  // 5. Other non-Latin scripts (must dominate noise and Latin screentones)
  const tamScore = (tamil >= minIndicThreshold) ? (tamil * 20 + 100) : 0;
  const telScore = (telugu >= minIndicThreshold) ? (telugu * 20 + 100) : 0;
  const benScore = (bengali >= minIndicThreshold) ? (bengali * 20 + 100) : 0;
  const gujScore = (gujarati >= minIndicThreshold) ? (gujarati * 20 + 100) : 0;
  const panScore = (gurmukhi >= minIndicThreshold) ? (gurmukhi * 20 + 100) : 0;
  const kanScore = (kannada >= minIndicThreshold) ? (kannada * 20 + 100) : 0;
  const malScore = (malayalam >= minIndicThreshold) ? (malayalam * 20 + 100) : 0;
  const araScore = (arabic >= minIndicThreshold) ? (arabic * 20 + 100) : 0;
  const cyrScore = (cyrillic >= minIndicThreshold) ? (cyrillic * 15 + 80) : 0;
  const thaScore = (thai >= minIndicThreshold) ? (thai * 20 + 100) : 0;
  const greScore = (greek >= minIndicThreshold) ? (greek * 20 + 100) : 0;
  const hebScore = (hebrew >= minIndicThreshold) ? (hebrew * 20 + 100) : 0;

  // 6. Latin Language Sub-classification (English, Spanish, French, German, Portuguese, Italian, Turkish, Vietnamese, Indonesian, Dutch)
  const lower = clean.toLowerCase();
  const baseLatin = latin * 15;
  let spaScore = 0;
  let porScore = 0;
  let fraScore = 0;
  let deuScore = 0;
  let itaScore = 0;
  let turScore = 0;
  let vieScore = 0;
  let indScore = 0;
  let nldScore = 0;
  let engScore = 0;

  if (latin >= 2) {
    if (/[ñáíóú¿¡]/i.test(clean) || /\b(el|los|las|del|por|para|con|que|pero|vida|amor|hacer|tiempo|muy|este|esta|después|perderlo|encontraremos|puedas|hablar|ahora|siempre)\b/i.test(lower)) {
      spaScore = baseLatin + 60;
    }
    if (/[ãõçê]/i.test(clean) || /\b(não|uma|com|para|você|dos|das|mais|como|sempre|fazer|tempo|vida|amor)\b/i.test(lower)) {
      porScore = baseLatin + 60;
    }
    if (/[éèêëàçœù]/i.test(clean) || /\b(les|des|dans|pour|avec|qui|que|pas|cette|faire|temps|toujours|monde)\b/i.test(lower)) {
      fraScore = baseLatin + 60;
    }
    if (/[äöüß]/i.test(clean) || /\b(der|die|das|und|den|von|mit|sich|des|auf|für|ist|nicht|eine|einer|haben|werden)\b/i.test(lower)) {
      deuScore = baseLatin + 60;
    }
    if (/\b(il|lo|la|gli|le|un|uno|una|del|della|dello|dei|degli|delle|nel|nella|nello|nei|negli|nelle|dal|dalla|dallo|dai|dagli|dalle|sul|sulla|sullo|sui|sugli|sulle|perché|anche|non|che|dove|sono|perso|averlo|ritrovarlo|incontreremo|puoi|puoili|venire|potrai|dopo|tutto|tutti|questo|questa|quello|quella|vita|amore|sempre|quando|come|molto|più)\b/i.test(lower)) {
      itaScore = baseLatin + 60;
    }
    if (/[\u011F\u011E\u015F\u015E\u0131\u0130]/.test(clean) || /\b(bir|için|ile|çok|daha|gibi|olan|veya|kadar|böyle|sonra|olarak|çünkü|güzel|hayat|insan|yaşarlar)\b/i.test(lower)) {
      turScore = baseLatin + 50;
    }
    if (/[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i.test(clean) || /\b(không|người|những|được|trong|chúng|nhiều|thành)\b/i.test(lower)) {
      vieScore = baseLatin + 50;
    }
    if (/\b(yang|dengan|tidak|adalah|mereka|karena|sudah|bisa|sampai|tentang)\b/i.test(lower)) {
      indScore = baseLatin + 45;
    }
    if (/\b(het|een|voor|niet|maar|zijn|worden|hebben|kunnen|zullen)\b/i.test(lower)) {
      nldScore = baseLatin + 45;
    }
    engScore = baseLatin + 20;
  }

  const candidates: DetectedScriptResult[] = [
    { name: 'Japanese', code: 'jpn', lang: 'jpn', score: jpnScore },
    { name: 'Chinese', code: 'chi_sim', lang: 'chi_sim', score: chiScore },
    { name: 'Korean', code: 'kor', lang: 'kor', score: korScore },
    { name: 'Arabic', code: 'ara', lang: 'ara', score: araScore },
    { name: 'Tamil', code: 'tam', lang: 'tam', score: tamScore },
    { name: 'Telugu', code: 'tel', lang: 'tel', score: telScore },
    { name: 'Bengali', code: 'ben', lang: 'ben', score: benScore },
    { name: 'Hindi', code: 'hin', lang: 'hin', score: devScore },
    { name: 'Gujarati', code: 'guj', lang: 'guj', score: gujScore },
    { name: 'Punjabi', code: 'pan', lang: 'pan', score: panScore },
    { name: 'Russian', code: 'rus', lang: 'rus', score: cyrScore },
    { name: 'Kannada', code: 'kan', lang: 'kan', score: kanScore },
    { name: 'Malayalam', code: 'mal', lang: 'mal', score: malScore },
    { name: 'Thai', code: 'tha', lang: 'tha', score: thaScore },
    { name: 'Greek', code: 'ell', lang: 'ell', score: greScore },
    { name: 'Hebrew', code: 'heb', lang: 'heb', score: hebScore },
    { name: 'Turkish', code: 'tur', lang: 'tur', score: turScore },
    { name: 'Vietnamese', code: 'vie', lang: 'vie', score: vieScore },
    { name: 'Indonesian', code: 'ind', lang: 'ind', score: indScore },
    { name: 'Dutch', code: 'nld', lang: 'nld', score: nldScore },
    { name: 'Spanish', code: 'spa', lang: 'spa', score: spaScore },
    { name: 'Portuguese', code: 'por', lang: 'por', score: porScore },
    { name: 'French', code: 'fra', lang: 'fra', score: fraScore },
    { name: 'German', code: 'deu', lang: 'deu', score: deuScore },
    { name: 'Italian', code: 'ita', lang: 'ita', score: itaScore },
    { name: 'English', code: 'eng', lang: 'eng', score: engScore },
  ];

  candidates.sort((a, b) => (b.score || 0) - (a.score || 0));
  if ((candidates[0].score || 0) > 0) return candidates[0];
  return { name: 'English', code: 'eng', lang: 'eng', score: 0 };
}
