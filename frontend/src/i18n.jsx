// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import all your language JSON files
import en from './translations/en.json';
import hi from './translations/hi.json';
import gu from './translations/gu.json'; // Gujarati
// import ml from './translations/ml.json'; // Malvi
import ta from './translations/ta.json'; // Tamil
// import fr from './translations/fr.json'; // French
// import ja from './translations/ja.json'; // Japanese

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  gu: { translation: gu },
  // ml: { translation: ml },
  ta: { translation: ta },
  // fr: { translation: fr },
  // ja: { translation: ja }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
   fallbackLng: 'en', // Default language if translation isn't available
    detection: {
      order: ['localStorage', 'navigator'], // Prioritize localStorage to persist language
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;