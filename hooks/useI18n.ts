import { I18N, CATEGORIES, LANGUAGES } from '../constants';
import type { CategoryKey, Language } from '../types';

let _language: Language = LANGUAGES[0];

const t = (key: keyof typeof I18N) => {
  return I18N[key]?.[_language.code] || key;
};

const tCategory = (key: CategoryKey) => {
  return CATEGORIES[key]?.[_language.code] || key;
};

const tContent = (content: Record<Language['code'], string>) => {
  if (!content) return '';
  return content[_language.code] || content.it || '';
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat(_language.locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
};

export const i18n = {
  setLanguage: (lang: Language) => {
    _language = lang;
  },
  get language() {
      return _language;
  },
  t,
  tCategory,
  tContent,
  formatPrice
};