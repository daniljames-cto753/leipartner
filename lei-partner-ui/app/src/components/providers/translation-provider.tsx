import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useState,
} from "react";
import { useLanguages } from "@/hooks/use-languages";
import localTranslations from "@/lib/locales/translations.json";

export interface TranslationProviderProps {
  children: ReactNode;
}

export interface ITranslationContext {
  translationData: Record<string, string> | null;
  t(key: string): string;
}

export const TranslationContext = createContext<ITranslationContext>({
  translationData: null,
  t: () => "",
});

const TranslationProvider: FC<TranslationProviderProps> = ({ children }) => {
  const [translationData, setTranslationData] = useState<Record<
    string,
    string
  > | null>(null);
  const { selectedLanguage } = useLanguages();

  useEffect(() => {  
    // @ts-ignore
    if (selectedLanguage && localTranslations[selectedLanguage.toLowerCase()]) {
      // @ts-ignore
      setTranslationData(localTranslations[selectedLanguage.toLowerCase()].translation);
    } else {
      setTranslationData(null);
    }
  }, [selectedLanguage]);

  function t(key: string): string {
    if (translationData && key in translationData) {
      return translationData[key];
    }
    return key;
  }

  return (
    <TranslationContext.Provider value={{ translationData, t }}>
      {!translationData && (
        <div className="fixed top-0 left-0 w-full h-full bg-white z-[500]"></div>
      )}
      {children}
    </TranslationContext.Provider>
  );
};

export default TranslationProvider;
