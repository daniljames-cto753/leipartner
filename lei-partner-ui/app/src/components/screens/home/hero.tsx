import React, { FC, ReactNode, useEffect, useState } from "react";
import { RapidLeiPartner } from "@/assets/icons";
import Button from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";
import { useLanguages } from "@/hooks/use-languages";
import Dialog from "@/components/ui/dialog";
import { useRouter } from "next/router";
import { useGetRecent30DaysGleif } from "@/lib/api/queries";

export interface HeroProps {
  recentData: any | undefined;
}
type HeroCardProps = {
  icon: ReactNode;
  title: string;
  description: ReactNode;
  isMain: boolean;
};

const countryObject: Record<string, Record<string, string>> = {
  dk: {
    en: "Denmark",
  },
  ee: {
    en: "Estonia",
    et: "Eestis",
  },
  gb: {
    en: "The UK",
  },
  ie: {
    en: "Ireland",
  },
  lu: {
    en: "Luxembourg",
  },
  nl: {
    en: "Netherlands",
  },
  ng: {
    en: "Nigeria",
  },
  lv: {
    en: "Latvia",
  },
  lt: {
    en: "Lithuania",
  },
  mt: {
    en: "Malta",
  },
};

const Hero: FC<HeroProps> = ({ recentData }) => {
  const { t, translationData } = useTranslation();
  const { selectedCountry, selectedLanguage } = useLanguages();
  const router = useRouter();
  const [showReferralDialog, setShowReferralDialog] = useState(false);
  const [referralUrl, setReferralUrl] = useState<string>("");
  const [isShowReferralButton, setIsShowReferralButton] = useState(false);
  const { data: recent30Days } = useGetRecent30DaysGleif();

  useEffect(() => {
    const currentURL = window.location.href;

    const isIncludeRef = currentURL.includes('ref');

    setIsShowReferralButton(
      isIncludeRef ? false : true
    )
  }, []);

  function getRandomRecentLei(prev?: string | null): string | null {
    // recent30Days is axios response from GLEIF API with shape { data: { data: [...] } }
    const list = (recent30Days as any)?.data?.data;
    if (Array.isArray(list) && list.length > 0) {
      // Try a few times to get a different value than previous
      for (let attempt = 0; attempt < 5; attempt++) {
        const idx = Math.floor(Math.random() * list.length);
        const candidate = list[idx]?.attributes?.lei ?? null;
        if (!candidate) continue;
        if (!prev || candidate !== prev) return candidate;
      }
      return list[0]?.attributes?.lei ?? null;
    }
    return null;
  }
  const [heroCards, setHeroCards] = useState<HeroCardProps[]>([
    {
      icon: <Icons.Camera />,
      title: t("heroCardValue1"),
      description: <p className={"line-clamp-1"}>{t("heroCardTitle1")}</p>,
      isMain: false,
    },
    {
      icon: <Icons.Windows />,
      title: t("heroCardValue1"),
      description: <p className={"line-clamp-1"}>{t("heroCardTitle2")}</p>,
      isMain: false,
    },
    {
      icon: <Icons.Calendar />,
      title: t("heroCardValue1"),
      description: <p className={"line-clamp-1"}>{t("heroCardTitle3")}</p>,
      isMain: false,
    },
  ]);
  useEffect(() => {
    if (recentData && translationData) {
      setHeroCards((prevState) => [
        {
          icon: <Icons.Camera />,
          title: t("heroCardValue1"),
          description: <p className={"line-clamp-1"}>{t("heroCardTitle1")}</p>,
          isMain: false,
        },
        {
          icon: <Icons.Windows />,
          title: recentData.total,
          description: <p className={"line-clamp-1"}>{t("heroCardTitle2")}</p>,
          isMain: false,
        },
        {
          icon: <Icons.Calendar />,
          title: recentData.last30Days,
          description: <p className={"line-clamp-1"}>{t("heroCardTitle3")}</p>,
          isMain: false,
        },
        {
          icon: <Icons.Dots />,
          title: recentData.lastLeiName + " " + recentData.lastLeiCode,
          description: <p>{t("heroCardTitle4")}</p>,
          isMain: true,
        },
      ]);
    }
  }, [recentData, translationData]);

  return (
    <div
      className={
        "box my-6 sm:my-20 flex justify-between  gap-14 min-[1300px]:gap-6 max-[1300px]:flex-col"
      }
    >
      <div>
        <div className={"flex gap-2 items-center"}>
          <RapidLeiPartner />
          <div className={"flex flex-col gap-1 text-[14px] font-semibold "}>
            <p className={"leading-[19.2px]"}>{t("rapidLeiLogoTop")}</p>
            <p className={"leading-[19.2px]"}>{t("rapidLeiLogoBottom")}</p>
          </div>
        </div>
        <h1
          className={
            "mainA:text-[64px] text-[40px]  mt-6 nb:mt-10 main:text-[48px] main:mt-12 uppercase leading-[45px] main:leading-[50px] mainA:leading-[76.8px] mainA:mt-[60px] mb-4 mainA:mb-10 text-primary font-semibold uppercase"
          }
        >
          {t("heroTitleLeft")} <br />{" "}
          <span className={"text-dark font-semibold font-plusJakartaSans"}>
            {" "}
            {t("heroTitleRight")}{" "}
            {
              countryObject?.[selectedCountry ?? "ee"]?.[
              selectedLanguage?.toLowerCase() ?? "en"
              ]
            }
          </span>
        </h1>
        <p
          className={
            "text-black font-medium leading-[22.4px] min-[800px]:w-[623px] text-[14px] mb:text-16"
          }
        >
          {t("heroDescription")}
        </p>
        <div
          className={
            "flex items-center gap-5 mt-[60px] max-[450px]:flex-col  max-[450px]:items-start"
          }
        >
          <Button
            label={t("getLeiCode")}
            className={"w-[206px]"}
            onClick={() => {
              document
                .getElementById("price")!
                .scrollIntoView({ behavior: "smooth" });
            }}
          />
          <Button
            label={t("updateLeiCode")}
            className={"w-[206px]"}
            onClick={() => {
              document
                .getElementById("price")!
                .scrollIntoView({ behavior: "smooth" });
            }}
          />
          {/* <Button
              label={t("referalCode")}
              className={"w-[206px]"}
              onClick={() => {
                // Choose a random actual LEI from recent 30 days (different from previous if possible);
                const prev = referralUrl ? referralUrl.split("?ref=")[1] : null;
                const code = getRandomRecentLei(prev) || (recentData?.lastLeiCode ?? "LEI");
                const origin =
                  process.env.NODE_ENV === "production"
                    ? "https://leipartner.com"
                    : "http://localhost:3000";
                const currentLocale = (router.locale as string) || "en-ee";
                setReferralUrl(`${origin}/${currentLocale}/?ref=${code}`);
                setShowReferralDialog(true);
              }}
            /> */}
          {
           isShowReferralButton && <Button
              label={t("referalCode")}
              className={"w-[206px]"}
              onClick={() => {
                // Choose a random actual LEI from recent 30 days (different from previous if possible);
                const prev = referralUrl ? referralUrl.split("?ref=")[1] : null;
                const code = getRandomRecentLei(prev) || (recentData?.lastLeiCode ?? "LEI");
                const origin =
                  process.env.NODE_ENV === "production"
                    ? "https://leipartner.com"
                    : "http://localhost:3000";
                const currentLocale = (router.locale as string) || "en-ee";
                setReferralUrl(`${origin}/${currentLocale}/?ref=${code}`);
                setShowReferralDialog(true);
              }}
            />
          } 
        </div>
        {showReferralDialog && (
          <Dialog
            close={() => setShowReferralDialog(false)}
            className="nb:col-span-4 nb:col-start-4 w-[560px] max-w-[90vw] h-auto min-h-fit py-6 px-6 rounded-[16px]"
          >
            <div className="max-w-[520px]">
              <h3 className="text-[20px] font-semibold mb-2">Share this link</h3>
              <p className="text-[#555] text-[14px] mb-4">
                Share this link with your friends! When they sign up on our homepage and purchase Leicode through your referral, you’ll earn an exclusive bonus as our way of saying thanks.
              </p>
              <div className="border border-[#D7D7D7] rounded-lg p-3 break-all mb-5">{referralUrl}</div>
              <div className="flex gap-3 justify-end">
                <button
                  className="px-4 py-2 rounded-full border border-borderGray hover:border-dark trans"
                  onClick={() => {
                    if (navigator?.clipboard?.writeText) {
                      navigator.clipboard.writeText(referralUrl).finally(() => setShowReferralDialog(false));
                    } else {
                      const ta = document.createElement('textarea');
                      ta.value = referralUrl;
                      ta.style.position = 'fixed';
                      ta.style.left = '-9999px';
                      document.body.appendChild(ta);
                      ta.focus();
                      ta.select();
                      try { document.execCommand('copy'); } catch { }
                      document.body.removeChild(ta);
                      setShowReferralDialog(false);
                    }
                  }}
                >
                  Copy link
                </button>
                <button
                  className="px-4 py-2 rounded-full bg-primary text-white trans"
                  onClick={() => {
                    window.open(referralUrl, '_blank', 'noopener,noreferrer');
                    setShowReferralDialog(false);
                  }}
                >
                  Open link
                </button>
              </div>
            </div>
          </Dialog>
        )}
      </div>
      <div className={"min-[1300px]:hidden"}>
        <div
          className={
            "w-full h-[240px] bg-primary rounded-[12px] flex flex-col justify-between mb:p-6 p-4 text-white"
          }
        >
          {heroCards.find((el) => el.isMain)?.icon}

          <div>
            <div
              className={"w-full whitespace-nowrap overflow-hidden "}
              style={{ boxSizing: "border-box" }}
            >
              <h3
                className={cn(
                  "font-semibold text-[28px] overflow-hidden inline-block "
                )}
              >
                {heroCards.find((el) => el.isMain)?.title}
              </h3>
            </div>
            {heroCards.find((el) => el.isMain)?.description}
          </div>
        </div>
        <div className={"flex overflow-x-auto mt-5  gap-4 "}>
          {heroCards
            .filter((el) => !el.isMain)
            .map((card, i) => (
              <div
                className={
                  "h-[240px] min-w-[240px] w-full rounded-[12px] flex flex-col justify-between border  p-4 mb:p-6 border-[#D7D7D7]"
                }
                key={i}
              >
                {card.icon}
                <div>
                  <h3 className={"text-20 font-semibold mb-1"}>{card.title}</h3>
                  {card.description}
                </div>
              </div>
            ))}
        </div>
      </div>

      <div
        className={
          "grid grid-cols-2 mainA:gap-10 main:gap-8 nb:gap-6 max-[1300px]:hidden"
        }
      >
        {heroCards.length === 4 ? (
          <>
            {heroCards.map((card, i) => (
              <div
                className={cn(
                  "   w-[280px] border p-6 rounded-[20px] border-[#D7D7D7] flex flex-col justify-between group ",
                  card.isMain ? "bg-primary text-white" : ""
                )}
                key={i}
              >
                {card.icon}
                <div>
                  <div
                    className={"w-full whitespace-nowrap overflow-hidden "}
                    style={{ boxSizing: "border-box" }}
                  >
                    <h3
                      className={cn(
                        "  font-semibold text-[28px] overflow-hidden inline-block  ",
                        card?.title?.length > 20 && "slide-text"
                      )}
                    >
                      {card.title}
                    </h3>
                  </div>

                  {card.description}
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            {[1, 2, 3, 4].map((el) => (
              <div
                className={cn(
                  "bg-neutral-100  animate-pulse w-[280px] border p-6 rounded-[20px] border-[#D7D7D7] flex flex-col justify-between group "
                )}
                key={el}
              >
                <div
                  className={
                    "h-8 w-8 rounded-[6px] bg-neutral-200 animate-pulse"
                  }
                ></div>
                <div>
                  <h3
                    className={
                      "h-[40px] w-full bg-neutral-200 animate-pulse rounded-[6px]"
                    }
                  ></h3>
                  <p
                    className={
                      "h-[20px] w-full bg-neutral-200 animate-pulse mt-1 rounded-[6px]"
                    }
                  >
                    {" "}
                  </p>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Hero;
