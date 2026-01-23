import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'EN' | 'KH';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations) => string;
}

// Added 'book_call' and synced keys with your Navigation component
export const translations = {
  home: { EN: "HOME", KH: "ទំព័រដើម" },
  about: { EN: "ABOUT US", KH: "អំពីយើង" },
  services: { EN: "SERVICES", KH: "សេវាកម្ម" },
  solutions: { EN: "SOLUTIONS", KH: "ដំណោះស្រាយ" },
  portfolios: { EN: "PORTFOLIOS", KH: "ស្នាដៃ" },
  blogs: { EN: "BLOGS", KH: "អត្ថបទ" },
  contact: { EN: "CONTACT", KH: "ទំនាក់ទំនង" },
  quote: { EN: "GET A QUOTE", KH: "ស្នើសុំតម្លៃ" },
  book_call: { EN: "BOOK A CALL", KH: "កក់ការហៅទូរសព្ទ" }, // Added for the button
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('EN');

  // Logic to safely return the translation based on current state
  const t = (key: keyof typeof translations) => {
    return translations[key] ? translations[key][lang] : key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};