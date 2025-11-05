import React, { FC, useEffect, useState } from "react";
import Button from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";

export interface HowItWorksProps {}

const HowItWorks: FC<HowItWorksProps> = () => {
  const { t } = useTranslation();
  const [bgColors, setBgColors] = useState<boolean[]>(Array(4).fill(false));

  const steps = [
    {
      id: "01",
      title: t("howItWorksItem1Title"),
      description: t("howItWorksItem1Description"),
    },
    {
      id: "02",
      title: t("howItWorksItem2Title"),
      description: t("howItWorksItem2Description"),
    },
    {
      id: "03",
      title: t("howItWorksItem3Title"),
      description: t("howItWorksItem3Description"),
    },
    {
      id: "04",
      title: t("howItWorksItem4Title"),
      description: t("howItWorksItem4Description"),
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const updatedSteps = steps.map((step, key) => {
        const element = document.getElementById(step.id);
        const rect = element?.getBoundingClientRect();

        if (rect?.top && rect.top < 300) {
          return true;
        } else {
          return false;
        }
      });
      setBgColors(updatedSteps);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={" py-[100px] min-[800px]:py-[200px] bg-[#F8F8F8] "}
      id={"process"}
    >
      <div
        className={
          "box flex justify-between h-max max-[1100px]:flex-col gap-16"
        }
      >
        <div className={"w-[342px] min-[1100px]:sticky top-[140px] self-start"}>
          <h2
            className={
              "uppercase text-40 font-bold leading-[44px] mb-[60px] text-primary"
            }
          >
            {t("howItWorksTitleLeft")}{" "}
            <span className={"text-dark font-plusJakartaSans"}>
              {t("howItWorksTitleRight")}
            </span>{" "}
          </h2>
          <h3 className={"font-medium leading-[28.8px] text-24 text-dark mb-7"}>
            {t("howItWorksSubtitleLeft")}{" "}
            <span className={"text-primary font-plusJakartaSans"}>
              {" "}
              {t("howItWorksSubtitleRight")}
            </span>
          </h3>
          <p className={"mb-[60px] text-16 leading-[22.4px]"}>
            {t("howItWorksDescription")}
          </p>
          <Button
            label={t("getLeiCode")}
            className={"w-[206px]"}
            onClick={() => {
              document
                .getElementById("price")!
                .scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
        <div>
          {steps.map((step, key) => (
            <div id={step.id} key={step.id}>
              <div className={"flex gap-6 sm:gap-12 min-[1100px]:gap-20"}>
                <div
                  className={`min-w-[60px] min-h-[60px] max-w-[60px] max-h-[60px]  sm:min-w-[72px] sm:min-h-[72px]  sm:max-w-[72px] sm:max-h-[72px] rounded-full text-white text-20 leading-6 flex justify-center items-center duration-400 ${
                    bgColors[key] ? "bg-primary" : "bg-dark"
                  }`}
                >
                  {step.id}
                </div>
                <div className={"w-[320px]"}>
                  <h3
                    className={
                      "text-primary text-24 font-medium leading-7 mb-7"
                    }
                  >
                    {step.title}
                  </h3>
                  <p className={"text-16 font-medium leading-[22px]"}>
                    {step.description}
                  </p>
                </div>
              </div>
              {step.id !== "04" && (
                <div className={"w-[1px] h-40 bg-[#D7D7D7] mb-8 ml-9 -mt-6"} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
