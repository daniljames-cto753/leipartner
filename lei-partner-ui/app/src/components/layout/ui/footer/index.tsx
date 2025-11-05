import React, { FC } from "react";
import { Footer1, Footer2, WhiteLogo } from "@/assets/icons";
import Link from "next/link";
import PaymentMethods from "@/lib/constants/payment-methods";
import { useTranslation } from "@/hooks/use-translation";
import { Icons } from "@/components/icons";
import { useLanguages } from "@/hooks/use-languages";
export interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  const { t } = useTranslation();
  const { selectedLanguage } = useLanguages();

  const NavigationData = [
    {
      id: 1,
      label: t("navigationPrice"),
      url: "price",
    },
    {
      id: 2,
      label: t("navigationProcess"),
      url: "process",
    },
    {
      id: 3,
      label: t("navigationAboutUs"),
      url: "about-us",
    },
    {
      id: 4,
      label: t("navigationFaq"),
      url: "faq",
    },
    {
      id: 5,
      label: t("navigationBlog"),
      url: "blog",
    },
  ];

  return (
    <>
      <div className={"pt-[120px] pb-20 bg-primary "}>
        <div className={"box"}>
          <div
            className={
              "flex justify-between max-[1200px]:flex-col max-[1200px]:gap-10"
            }
          >
            <WhiteLogo />
            <div className={"flex gap-5 items-start sm:items-center max-[500px]:flex-col "}>
              {NavigationData.map((nav) => (
                <button
                  onClick={() => {
                    document
                      .getElementById(nav.url)!
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                  key={nav.id}
                  className={
                    "text-white trans hover:text-dark text-18 font-medium text-left"
                  }
                >
                  {nav.label}
                </button>
              ))}
              <Link
                href={selectedLanguage === "EN" ? "/contact" : "/kontakt"}
                className={
                  "text-white trans hover:text-dark text-18 font-medium text-left"
                }
              >
                {t("contactUs")}
              </Link>
            </div>
          </div>
          <div className={"flex flex-col min-[1200px]:items-end gap-8 my-20 "}>
            <p
              className={"text-white trans hover:text-dark text-18 font-medium"}
            >
              +372 5625 7657
            </p>
            <p
              className={"text-white trans hover:text-dark text-18 font-medium"}
            >
              info@leipartner.com
            </p>
            <Link
              href={`https://search.gleif.org/#/record/98450073703F59B5E047`}
              className={"text-white trans hover:text-dark text-18 font-medium"}
            >
              98450073703F59B5E047
            </Link>
          </div>
          <div
            className={
              "flex justify-between items-center mt-20 max-[1200px]:flex-col-reverse max-[1200px]:items-start max-[1200px]:gap-8"
            }
          >
            <div className={"flex gap-2.5 items-center  flex-wrap"}>
              {PaymentMethods.map((paymentMethod) => (
                <div key={paymentMethod.id}>{paymentMethod.icon}</div>
              ))}
            </div>
            <div className={"flex gap-4 max-[500px]:flex-col"}>
              <div className={"flex items-center gap-2"}>
                <Icons.Rapid />
                <p className={"w-[155px] text-dark font-semibold text-[12px]"}>
                  {t("rapidLei")}
                </p>
              </div>
              <div className={"flex items-center gap-2"}>
                <Icons.Gleif />
                <p className={"w-[155px] text-dark font-semibold text-[12px]"}>
                  {t("gleif")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={
          "min-h-[52px] max-sm:py-4 w-full bg-white flex items-center justify-between "
        }
      >
        <div
          className={
            "box flex items-center justify-between w-full max-[900px]:flex-col"
          }
        >
          <p className={"text-dark text-14 font-medium "}>{t("copyright")}</p>
          <p className={"text-14 text-dart font-medium"}>
            {t("pleaseReadThe")}{" "}
            <Link
              href={
                selectedLanguage === "EN"
                  ? "/privacy-policy"
                  : "/privaatsuspoliitika"
              }
              className={"underline"}
            >
              {" "}
              {t("privacyPolicy")}
            </Link>{" "}
            {t("and")}{" "}
            <Link
              href={
                selectedLanguage === "EN"
                  ? "/terms-conditions"
                  : "/muugitingimused"
              }
              className={"underline"}
            >
              {" "}
              {t("termsOfService")}{" "}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
