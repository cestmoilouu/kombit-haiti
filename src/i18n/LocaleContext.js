import React, { createContext, useContext, useMemo, useState } from 'react';
import strings from './strings';

const LocaleContext = createContext({
  locale: 'en',
  t: (key) => key,
  setLocale: () => {},
});

export const LocaleProvider = ({ children }) => {
  const [locale, setLocale] = useState('en');

  const value = useMemo(() => {
    const dict = strings[locale] || strings.en;
    return {
      locale,
      setLocale,
      t: (key) => dict[key] ?? key,
    };
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = () => useContext(LocaleContext);
