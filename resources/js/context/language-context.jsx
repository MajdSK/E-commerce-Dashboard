import { useState, useEffect, createContext, useContext } from 'react';

export const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  let initial = localStorage.getItem('language');
  const [language, setlanguage] = useState(initial || 'english');
  const makelanguage = () => {
    if (language === 'arabic') {
      localStorage.setItem("language", 'english');
    } else {
      localStorage.setItem("language", 'arabic');
    }
    setlanguage((language === 'english') ? 'arabic' : 'english');
  }
  useEffect(() => {
    if (language === 'arabic') {
      document.documentElement.classList.add("rtl");
    }
    else {
      document.documentElement.classList.remove("rtl");
    }
  }, [language]);
  return (<LanguageContext.Provider value={{ makelanguage, language, setlanguage }}>
    {children}
  </LanguageContext.Provider>
  );
}
export function useLanguage() {
  return useContext(LanguageContext);
};