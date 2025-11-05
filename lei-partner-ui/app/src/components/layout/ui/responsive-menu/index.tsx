import React, { FC, useState } from "react";
import { useLockedBody } from "usehooks-ts";
import { Icons } from "@/components/icons";
import Link from "next/link";
import { Logo, ChevronRight } from "@/assets/icons";
import { useLanguages } from "@/hooks/use-languages";
import { useTranslation } from "@/hooks/use-translation";
import { useRouter } from "next/router";
import { cn } from "@/lib/utils";

export interface ResponsiveMenuProps {
  close(): void;
}
type NavigationElementProps = {
  url: string;
  label: string;
};
const ResponsiveMenu: FC<ResponsiveMenuProps> = ({ close }) => {
  useLockedBody(true, "root");
  const { t } = useTranslation();
  const router = useRouter();
  const [countryModalOpen, setCountryModalOpen] = useState<boolean>(false);
  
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
    },
  ];
  const {
    languageData,
    countryData,
    selectedLanguage,
    selectedCountry,
    changeSelectedLanguage,
    changeSelectedCountry,
  } = useLanguages();
  
  const currentCountry = countryData?.find((el) => el.code === selectedCountry);
  
  return (
    <div
      className={
        "fixed w-full h-full top-0 left-0 z-[5000] bg-white px-3 py-[30px] flex flex-col justify-between"
      }
    >
      <div className={"flex items-center justify-between"}>
        <Link href={"/"}>
          <Logo className={"w-[172px] "} />
        </Link>
        <Icons.BurgerClose onClick={close} className={"cursor-pointer"} />
      </div>
      <div className={"flex flex-col gap-9 items-start"}>
        {navigations.map((navigationElement, i) =>
          navigationElement.url === "contact-us" ? (
            <Link
              href={selectedLanguage === "EN" ? "/contact" : "/kontakt"}
              onClick={() => {
                close();
              }}
              key={i}
              className={
                " font-bold trans hover:text-primary text-[28px] min-[400px]:text-[32px] min-[500px]:text-[40px] uppercase text-dark leading-[32px] min-[400px]:leading-[40px] min-[500px]:leading-[48px]"
              }
            >
              {navigationElement.label}
            </Link>
          ) : router.route === "/" ? (
            <button
              onClick={() => {
                document
                  .getElementById(navigationElement.url)!
                  ?.scrollIntoView({ behavior: "smooth" });
                close();
              }}
              key={i}
              className={
                " font-bold trans hover:text-primary text-[28px] min-[400px]:text-[32px] min-[500px]:text-[40px] uppercase text-dark leading-[32px] min-[400px]:leading-[40px] min-[500px]:leading-[48px]"
              }
            >
              {navigationElement.label}
            </button>
          ) : (
            <Link
              href={{
                pathname: "/",
                query: { url: `${navigationElement.url}` },
              }}
              onClick={() => {
                close();
              }}
              key={i}
              className={
                " font-bold trans hover:text-primary text-[28px] min-[400px]:text-[32px] min-[500px]:text-[40px] uppercase text-dark leading-[32px] min-[400px]:leading-[40px] min-[500px]:leading-[48px]"
              }
            >
              {navigationElement.label}
            </Link>
          )
        )}
      </div>
      <div className={"flex flex-col gap-4"}>
        {/* Language Selection */}
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <button
              className={"text-[16px] text-dark font-medium"}
              onClick={changeSelectedLanguage}
            >
              {languageData?.find((lang) => lang.code === selectedLanguage)?.name}
            </button>
          </div>
          <p className={"text-[16px] text-dark font-medium"}>
            Info@leipartner.com
          </p>
        </div>
        
        {/* Country Selection */}
        <div className="relative">
          <button
            onClick={() => setCountryModalOpen(!countryModalOpen)}
            className={cn(
              "w-full bg-dark text-white py-3 px-4 rounded-lg flex items-center justify-between trans hover:bg-primary",
              countryModalOpen && "bg-primary"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-[16px] font-medium">
                {currentCountry?.name || "Select Country"}
              </span>
              {selectedCountry && (
                <img
                  src={`/flags/${selectedCountry?.toLowerCase()}.svg`}
                  alt={selectedCountry as string}
                  className="object-cover w-6 h-4"
                />
              )}
            </div>
            <ChevronRight 
              className={cn(
                "w-5 h-5 trans",
                countryModalOpen && "rotate-90"
              )}
            />
          </button>
          
          {/* Country Modal */}
          {countryModalOpen && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-dark text-white rounded-lg overflow-hidden">
              {countryData
                ?.filter((el) => el.code !== selectedCountry)
                .map((country) => (
                  <div
                    className={
                      "p-4 cursor-pointer trans hover:bg-primary flex items-center justify-between"
                    }
                    key={country.id}
                    onClick={() => {
                      changeSelectedCountry(country.code);
                      setCountryModalOpen(false);
                    }}
                  >
                    <span className="text-[16px] font-medium">{country.name}</span>
                    <img
                      src={`/flags/${country.code.toLowerCase()}.svg`}
                      alt={country.code}
                      className="object-cover w-6 h-4"
                    />
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResponsiveMenu;
