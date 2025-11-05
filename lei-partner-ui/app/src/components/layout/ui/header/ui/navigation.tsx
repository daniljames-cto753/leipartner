import React, { FC, useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";
import { useLanguages } from "@/hooks/use-languages";

export interface NavigationProps {}

type NavigationElementProps = {
  url: string;
  label: string;
};
const Navigation: FC<NavigationProps> = () => {
  const { t } = useTranslation();
  const {
    changeSelectedLanguage,
    selectedLanguage,
    selectedCountry,
    languageData,
    countryData,
  } = useLanguages();

  const [nextLanguage, setNextLanguage] = useState<string | null>(null);

  useEffect(() => {
    const country = countryData.find(
      (country) => country.code === selectedCountry
    );
    if (country && languageData) {
      const currentLanguageIndex = country.languages.findIndex(
        (lang) => lang.toLowerCase() === selectedLanguage?.toLowerCase()
      );
      const nextLanguageIndex =
        country.languages.length > 1
          ? (currentLanguageIndex + 1) % country.languages.length
          : null;

      setNextLanguage(
        nextLanguageIndex !== null
          ? (languageData?.find(
              (language) =>
                language.code.toLowerCase() ===
                country.languages[nextLanguageIndex]
            )?.name as string)
          : null
      );
    }
  }, [selectedCountry, selectedLanguage]);

  const navigations: NavigationElementProps[] = [
    {
      label: t("navigationPrice"),
      url: "price",
    },
    {
      label: t("navigationProcess"),
      url: "process",
    },
    {
      label: t("navigationAboutUs"),
      url: "about-us",
    },
    {
      label: t("navigationFaq"),
      url: "faq",
    },
    {
      label: t("navigationBlog"),
      url: "blog",
    },
    {
      label: t("contactUs"),
      url: "contact-us",
    }
  ];
  return (
    <div
      className={"w-full flex items-center justify-around max-[1100px]:hidden"}
    >
      <div className="flex gap-10 ml-20">
        {navigations.slice(0, 6).map((navigationElement, i) =>
          navigationElement.url === "contact-us" ? (
            <Link
              href={selectedLanguage === "EN" ? "/contact" : "/kontakt"}
              key={i}
              className={`min-[1100px]:text-[16px] font-normal trans hover:text-primary`}
            >
              {navigationElement.label}
            </Link>
          ) : (
            <button
              onClick={() => {
                document
                  .getElementById(navigationElement.url)!
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              key={i}
              className={`min-[1100px]:text-[16px] font-normal trans hover:text-primary`}
            >
              {navigationElement.label}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default Navigation;
