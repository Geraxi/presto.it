import { I18N, CATEGORIES, LANGUAGES } from '../constants.js';
import type { Language, CategoryKey } from '../types.js';

let _language: Language = LANGUAGES[0];

const t = (key: keyof typeof I18N | string): string => {
  const translation = I18N[key as keyof typeof I18N];
  return translation?.[_language.code] ?? key;
};

const tCategory = (key: CategoryKey): string => {
  const translation = CATEGORIES[key];
  return translation?.[_language.code] ?? key;
};

const tContent = (content: Record<Language['code'], string> | string): string => {
  if (!content) return '';
  if (typeof content === 'string') return content;
  return content[_language.code] ?? content.it ?? '';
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
  formatPrice,
};