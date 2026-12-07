import { UI_TRANSLATIONS } from './ui';
import { TOOLS_CONFIG, type SupportedLocale, ALL_TOOL_KEYS } from './tools';
import { getInfoPageBySlug, getInfoPageUrl } from './infoPages';

export const defaultLocale: SupportedLocale = 'en';
export const supportedLocales: SupportedLocale[] = ['en', 'es', 'pt', 'ko'];

export function getLangFromUrl(url: URL): SupportedLocale {
  const [, lang] = url.pathname.split('/');
  if (lang && supportedLocales.includes(lang as SupportedLocale)) {
    return lang as SupportedLocale;
  }
  return defaultLocale;
}

export function useTranslations(lang: SupportedLocale) {
  return function t(key: keyof typeof UI_TRANSLATIONS['en']): string {
    return UI_TRANSLATIONS[lang]?.[key] ?? UI_TRANSLATIONS[defaultLocale][key] ?? (key as string);
  };
}

export function getToolBySlug(slug: string, lang: SupportedLocale) {
  for (const key of ALL_TOOL_KEYS) {
    if (TOOLS_CONFIG[key][lang].slug === slug) {
      return { id: key, ...TOOLS_CONFIG[key][lang] };
    }
  }
  // Fallback to checking english slug
  for (const key of ALL_TOOL_KEYS) {
    if (TOOLS_CONFIG[key].en.slug === slug) {
      return { id: key, ...TOOLS_CONFIG[key][lang] };
    }
  }
  return null;
}

export function getToolUrl(toolId: string, targetLocale: SupportedLocale): string {
  const toolEntry = TOOLS_CONFIG[toolId];
  if (!toolEntry) return `/${targetLocale}/`;
  const slug = toolEntry[targetLocale]?.slug ?? toolEntry.en.slug;
  return `/${targetLocale}/${slug}/`;
}

export function getEquivalentUrl(currentPathname: string, targetLocale: SupportedLocale): string {
  // Strip leading and trailing slashes
  const segments = currentPathname.replace(/^\/|\/$/g, '').split('/');
  const currentLocale = segments[0] as SupportedLocale;
  const currentSlug = segments[1];

  if (!currentSlug) {
    return `/${targetLocale}/`;
  }

  // Find tool by current slug
  const matchedTool = getToolBySlug(currentSlug, currentLocale || defaultLocale);
  if (matchedTool) {
    return getToolUrl(matchedTool.id, targetLocale);
  }

  // Find info/legal page by current slug (decode URI component for non-ASCII slugs like Korean)
  const decodedSlug = decodeURIComponent(currentSlug);
  const matchedInfoPage = getInfoPageBySlug(decodedSlug, currentLocale || defaultLocale);
  if (matchedInfoPage) {
    return getInfoPageUrl(matchedInfoPage, targetLocale);
  }

  return `/${targetLocale}/`;
}

export const LOCALE_NAMES: Record<SupportedLocale, { native: string; flag: string }> = {
  en: { native: 'English (US)', flag: '🇺🇸' },
  es: { native: 'Español (LATAM)', flag: '🇪🇸' },
  pt: { native: 'Português (Brasil)', flag: '🇧🇷' },
  ko: { native: '한국어 (Korea)', flag: '🇰🇷' }
};
