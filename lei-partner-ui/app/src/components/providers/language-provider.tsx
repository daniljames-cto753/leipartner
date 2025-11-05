import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useState,
} from "react";
import { CountryProps, LanguageProps } from "@/types";
import { useGetLanguages } from "@/lib/api/queries";
import { useRouter } from "next/router";

export interface LanguageProviderProps {
  children: ReactNode;
}

export interface ILanguageContext {
  languageData: LanguageProps[] | null;
  countryData: CountryProps[];
  isFetched: boolean;
  isError: boolean;
  selectedCountry: string | null;
  selectedLanguage: string | null;
  global: boolean;
  setGlobal: (data: any) => void;
  setSelectedLanguage(newLanguage: string): void;
  setSelectedCountry(newCountry: string): void;
  changeSelectedLanguage(): void;
  changeSelectedCountry(newCountry: string): void;
}

export const LanguageContext = createContext<ILanguageContext>({
  languageData: null,
  countryData: [
    {
      id: Math.random().toString(),
      name: "Denmark",
      code: "dk",
      possibleLanguages: ["da"], // English, Danish
      languages: [],
      defaultLanguage: "da",
    },
    {
      id: Math.random().toString(),
      name: "Estonia",
      code: "ee",
      possibleLanguages: ["et"], // Estonian, English
      languages: [],
      defaultLanguage: "et",
    },
    {
      id: Math.random().toString(),
      name: "The Great Britain",
      code: "gb",
      possibleLanguages: ["en"], // English only
      languages: [],
      defaultLanguage: "en",
    },
    {
      id: Math.random().toString(),
      name: "Ireland",
      code: "ie",
      possibleLanguages: ["ga"], // English, Irish
      languages: [],
      defaultLanguage: "ga",
    },
    {
      id: Math.random().toString(),
      name: "Luxembourg",
      code: "lu",
      possibleLanguages: ["lb"], // many official langs
      languages: [],
      defaultLanguage: "lb",
    },
    {
      id: Math.random().toString(),
      name: "Netherlands",
      code: "nl",
      possibleLanguages: ["nl"],
      languages: [],
      defaultLanguage: "nl",
    },
    {
      id: Math.random().toString(),
      name: "Nigeria",
      code: "ng",
      possibleLanguages: ["en"],
      languages: [],
      defaultLanguage: "en",
    },
    {
      id: Math.random().toString(),
      name: "Latvia",
      code: "lv",
      possibleLanguages: ["lv"], // Latvian + English
      languages: [],
      defaultLanguage: "lv",
    },
    {
      id: Math.random().toString(),
      name: "Lithuania",
      code: "lt",
      possibleLanguages: ["lt"], // Lithuanian + English
      languages: [],
      defaultLanguage: "lt",
    },
    {
      id: Math.random().toString(),
      name: "Malta",
      code: "mt",
      possibleLanguages: ["mt"], // Maltese + English
      languages: [],
      defaultLanguage: "mt",
    },
  ],
  isFetched: false,
  isError: false,
  selectedCountry: null,
  selectedLanguage: null,
  global: false,
  setGlobal: (data: any) => {},
  setSelectedLanguage: (newLanguage: string) => {},
  setSelectedCountry: (newCountry: string) => {},
  changeSelectedLanguage() {},
  changeSelectedCountry: (newCountry: string) => {},
});
const LanguageProvider: FC<LanguageProviderProps> = ({ children }) => {
  const [languageData, setLanguageData] = useState<LanguageProps[] | null>(
    null
  );

  const [global, setGlobal] = useState(true);

  const { data: languages, isError, isFetched } = useGetLanguages();
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const { push, pathname, locale, query } = useRouter();

  const [countryData, setCountryData] = useState<CountryProps[]>([
    {
      id: Math.random().toString(),
      name: "Denmark",
      code: "dk",
      possibleLanguages: ["da"], // English, Danish
      languages: [],
      defaultLanguage: "da",
    },
    {
      id: Math.random().toString(),
      name: "Estonia",
      code: "ee",
      possibleLanguages: ["et"], // Estonian, English
      languages: [],
      defaultLanguage: "et",
    },
    {
      id: Math.random().toString(),
      name: "The Great Britain",
      code: "gb",
      possibleLanguages: ["en"], // English only
      languages: [],
      defaultLanguage: "en",
    },
    {
      id: Math.random().toString(),
      name: "Ireland",
      code: "ie",
      possibleLanguages: ["ga"], // English, Irish
      languages: [],
      defaultLanguage: "ga",
    },
    {
      id: Math.random().toString(),
      name: "Luxembourg",
      code: "lu",
      possibleLanguages: ["lb"], // many official langs
      languages: [],
      defaultLanguage: "lb",
    },
    {
      id: Math.random().toString(),
      name: "Netherlands",
      code: "nl",
      possibleLanguages: ["nl"],
      languages: [],
      defaultLanguage: "nl",
    },
    {
      id: Math.random().toString(),
      name: "Nigeria",
      code: "ng",
      possibleLanguages: ["en"],
      languages: [],
      defaultLanguage: "en",
    },
    {
      id: Math.random().toString(),
      name: "Latvia",
      code: "lv",
      possibleLanguages: ["lv"], // Latvian + English
      languages: [],
      defaultLanguage: "lv",
    },
    {
      id: Math.random().toString(),
      name: "Lithuania",
      code: "lt",
      possibleLanguages: ["lt"], 
      languages: [],
      defaultLanguage: "lt",
    },
    {
      id: Math.random().toString(),
      name: "Malta",
      code: "mt",
      possibleLanguages: ["mt"], 
      languages: [],
      defaultLanguage: "mt",
    },
  ]);

  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  useEffect(() => {
    if (languages) {
      setLanguageData(languages.data);

      const updatedCountries = countryData.map((country) => {
        const matchedLanguageCodes = languages.data
          .map((lang) => lang.code.toLowerCase())
          .filter((code) => country.possibleLanguages.includes(code));

        return {
          ...country,
          languages: matchedLanguageCodes,
        };
      });

      setCountryData(updatedCountries);

      // const possibleExistedLang = localStorage.getItem("lang");
      if (locale && locale !== "default") {
        const [localeLanguage, localeCountry] = locale?.split("-");
        const language = languages.data.find(
          (el) => el.code.toLowerCase() === localeLanguage
        );

        localeCountry !== selectedCountry &&
          changeSelectedCountry(localeCountry);

        if (!!language) {
          setSelectedLanguage(localeLanguage.toUpperCase());
        } else {
          setSelectedLanguage(
            languages.data ? localeLanguage.toUpperCase() : null
          );
          if (languages.data.length > 0) {
            localStorage.setItem("lang", languages.data[0].code);
          }
        }
      } else {
        if (languages.data.length > 0) {
          setSelectedLanguage(languages.data[0].code);
          localStorage.setItem("lang", languages.data[0].code);
        }
      }
    }
  }, [languages, locale]);

  function changeSelectedLanguage() {
    const country = countryData.find(
      (country) => country.code === selectedCountry
    );

    if (!country || country.possibleLanguages.length <= 1) {
      return;
    }

    const currentLanguageIndex = country.possibleLanguages.findIndex(
      (lang) => lang.toLowerCase() === selectedLanguage?.toLowerCase()
    );

    const nextLanguageIndex =
      (currentLanguageIndex + 1) % country.possibleLanguages.length;
    const nextLanguage = country.possibleLanguages[nextLanguageIndex];

    localStorage.setItem("lang", nextLanguage.toUpperCase());
    setSelectedLanguage(nextLanguage.toUpperCase());

    push(pathname, pathname, {
      locale: `${nextLanguage.toLowerCase()}-${selectedCountry?.toLowerCase()}`,
    });
  }

  function changeSelectedCountry(newCountry: string) {
    const country = countryData.find((el) => el.code === newCountry);

    if (country) {
      setSelectedCountry(newCountry);

      const newLanguage = country.defaultLanguage.toUpperCase();

      localStorage.setItem("lang", newLanguage);
      setSelectedLanguage(newLanguage);

      // if (localeCountry !== newCountry) {
      //   push(pathname, pathname, {
      //     locale: `${newLanguage.toLowerCase()}-${newCountry.toLowerCase()}`,
      //   });
      // }

      push(
        {
          pathname: pathname,
          query,
        },
        undefined,
        {
          shallow: true,
          locale: `${newLanguage.toLowerCase()}-${newCountry.toLowerCase()}`,
        }
      );
    }
  }

  return (
    <LanguageContext.Provider
      value={{
        countryData,
        languageData,
        isFetched,
        isError,
        selectedLanguage,
        selectedCountry,
        global,
        setGlobal,
        setSelectedCountry,
        setSelectedLanguage,
        changeSelectedLanguage,
        changeSelectedCountry,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
