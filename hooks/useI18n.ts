import { I18N, CATEGORIES, LANGUAGES } from '../constants.js';
import type { CategoryKey, Language } from '../types.js';

type LocalizedRecord = Record<Language['code'], string>;

let _language: Language = LANGUAGES[0];

const t = (key: string): string => {
  return I18N[key]?.[_language.code] || key;
};

const tCategory = (key: CategoryKey): string => {
  return CATEGORIES[key]?.[_language.code] || key;
};

const tContent = (content: LocalizedRecord | string | undefined): string => {
  if (!content) return '';
  if (typeof content === 'string') return content;
  return content[_language.code] || content.it || '';
};

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat(_language.locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
};

export const i18n = {
  setLanguage: (lang: Language) => {
    _language = lang;
  },
  get language(): Language {
      return _language;
  },
  t,
  tCategory,
  tContent,
  formatPrice
} as const;