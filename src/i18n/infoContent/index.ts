import type { SupportedLocale } from '../tools';
import type { LocaleInfoContent } from './types';
import { EN_INFO_CONTENT } from './en';
import { ES_INFO_CONTENT } from './es';
import { PT_INFO_CONTENT } from './pt';
import { KO_INFO_CONTENT } from './ko';

const CONTENT_BY_LOCALE: Record<SupportedLocale, LocaleInfoContent> = {
  en: EN_INFO_CONTENT,
  es: ES_INFO_CONTENT,
  pt: PT_INFO_CONTENT,
  ko: KO_INFO_CONTENT,
};

export function getInfoContent(locale: SupportedLocale): LocaleInfoContent {
  return CONTENT_BY_LOCALE[locale] ?? EN_INFO_CONTENT;
}

export type { InfoSection, InfoPageBody, ContactPageContent, LocaleInfoContent } from './types';
