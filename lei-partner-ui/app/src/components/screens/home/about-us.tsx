import React, { FC, ReactNode, useEffect, useState } from "react";
import { Icons } from "@/components/icons";
import { useTranslation } from "@/hooks/use-translation";
import { AxiosResponse } from "axios";

export interface AboutUsProps {
  recentData: any | undefined;
}

type AboutUsItemProps = {
  value: (isWhite?: boolean) => ReactNode;
  description: string;
};
const AboutUs: FC<AboutUsProps> = ({ recentData }) => {
  const { t } = useTranslation();
  const [bgColors, setBgColors] = useState<boolean[]>(Array(6).fill(false));

  const aboutUsItems: AboutUsItemProps[] = [
    {
      value: () => (
        <p
          className={
            "text-[52px] font-bold leading-[57.2px] group-hover:text-white h-11"
          }
        >
          {t("aboutUsInNumbersItemTitle1")}
        </p>
      ),
      description: t("aboutUsInNumbersItemDescription1"),
    },
    {
      value: (isWhite) => (
        <Icons.AboutUs1
          className={`group-hover:[&>path]:stroke-white group-hover:last:[&>path]:fill-white  h-11 ${
            isWhite ? "[&>path]:stroke-white last:[&>path]:fill-white" : ""
          }`}
        />
      ),
      description: t("aboutUsInNumbersItemDescription2"),
    },
    {
      value: (isWhite) => (
        <Icons.AboutUs2
          className={`group-hover:[&>rect]:stroke-white group-hover:last:[&>rect]:fill-white h-11 ${
            isWhite ? "last:[&>rect]:fill-white [&>rect]:stroke-white" : ""
          }`}
        />
      ),
      description: t("aboutUsInNumbersItemDescription3"),
    },
    {
      value: () => (
        <p
          className={
            "text-[52px] font-bold leading-[57.2px] group-hover:text-white h-11"
          }
        >
          {t("aboutUsInNumbersItemTitle4")}
        </p>
      ),
      description: t("aboutUsInNumbersItemDescription4"),
    },
    {
      value: () => (
        <p
          className={
            "text-[52px] font-bold leading-[57.2px] group-hover:text-white h-11"
          }
        >
          {recentData?.total ?? 0}
        </p>
      ),
      description: t("aboutUsInNumbersItemDescription5"),
    },
    {
      value: (isWhite) => (
        <Icons.AboutUs3
          className={`group-hover:[&>path]:stroke-white group-hover:[&>ellipse]:fill-white h-11 ${
            isWhite ? "[&>path]:stroke-white [&>ellipse]:fill-white" : ""
          }`}
        />
      ),
      description: t("aboutUsInNumbersItemDescription6"),
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const updatedSteps = bgColors.map((_, key) => {
        const element = document.getElementById(key.toString());
        const rect = element?.getBoundingClientRect();

        if (key % 2) {
          if (rect?.top && rect.top < 250) {
            return true;
          } else {
            return false;
          }
        } else {
          if (rect?.top && rect.top < 350) {
            return true;
          } else {
            return false;
          }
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
      className={
        "box my-[100px] min-[800px]:my-[200px] flex justify-between gap-10 scroll-m-[200px] max-[1100px]:flex-col"
      }
      id={"about-us"}
    >
      <div>
        <h2
          className={
            "text-dark font-bold leading-[44px] text-40 uppercase min-w-max"
          }
        >
          {t("aboutUsInNumbersTitleLeft")} <br />{" "}
          <span className={"text-primary font-plusJakartaSans"}>
            {t("aboutUsInNumbersTitleRight")}
          </span>
        </h2>
      </div>
      <div
        className={
          " max-w-[700px] nb:max-w-[800px] main:max-w-[1000px] mainA:max-w-[1200px]  min-[800px]:rounded-[20px]  overflow-x-auto flex  w-full border border-[#D7D7D7] border-b-0  min-[800px]:grid-cols-2 min-[800px]:grid min-[800px]:[&>*:nth-child(2)]:rounded-tr-[20px] min-[800px]:[&>*:nth-child(5)]:rounded-bl-[20px] trans"
        }
      >
        {aboutUsItems.map((item, i) => (
          <div
            id={i.toString()}
            key={i}
            className={`hover:bg-primary group h-[320px] flex px-10 max-[800px]:rounded-none justify-center flex-col  border-[#D7D7D7] odd:border-r odd:border-b even:border-b  min-[800px]:first:rounded-tl-[20px] min-[800px]:last:rounded-br-[20px] trans ${
              bgColors[i] ? "bg-primary text-white" : "text-[#252525]"
            }`}
          >
            {item.value(bgColors[i])}
            <p
              className={
                "mt-4 font-medium leading-[22.4px] group-hover:text-white h-[56px] w-[280px]"
              }
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
