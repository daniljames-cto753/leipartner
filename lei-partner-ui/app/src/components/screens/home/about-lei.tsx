import React, { FC } from "react";
import { useTranslation } from "@/hooks/use-translation";

export interface AboutLeiProps {}

const AboutLei: FC<AboutLeiProps> = () => {
  const { t } = useTranslation();
  const aboutData = [
    t("whatDoesTheLeiNumberRepresentItem1"),
    t("whatDoesTheLeiNumberRepresentItem2"),
    t("whatDoesTheLeiNumberRepresentItem3"),
    t("whatDoesTheLeiNumberRepresentItem4"),
  ];
  return (
    <div
      className={
        "box bg-primary  min-[1200px]:rounded-[40px] px-[60px] py-[100px] flex justify-between max-[1400px]:flex-col gap-10 max-[1920px]:mx-[40px] max-[1200px]:m-0"
      }
    >
      <div>
        <h2 className={"text-white font-bold leading-[44px] text-40 uppercase"}>
          {t("whatDoesTheLeiNumberRepresentTitleLeft")}
          <br />{" "}
          <span className={"text-[#252525] font-plusJakartaSans"}>
            {" "}
            {t("whatDoesTheLeiNumberRepresentTitleMiddle")}
          </span>{" "}
          {t("whatDoesTheLeiNumberRepresentTitleRight")}
        </h2>
        <div className={"mt-20 max-[900px]:hidden"}>
          <div className={"w-[840px] flex flex-col gap-4"}>
            <div
              className={"w-full relative bg-[#3232320A] h-20 rounded-[12px]"}
            >
              <div
                className={
                  "absolute bg-dark text-white w-[15%] h-full rounded-l-[12px] p-3"
                }
              >
                <h3 className={"font-medium mb-3"}>1-4</h3>
                <p className={"font-medium text-[14px]"}>LOU ID</p>
              </div>
            </div>
            <div
              className={"w-full relative bg-[#3232320A] h-20 rounded-[12px]"}
            >
              <div
                className={
                  "absolute bg-dark text-white w-[15%] h-full left-[15%] p-3"
                }
              >
                <h3 className={"font-medium mb-3"}>5-6</h3>
                <p className={"font-medium text-[14px]"}>0.0.</p>
              </div>
            </div>
            <div
              className={"w-full relative bg-[#3232320A] h-20 rounded-[12px]"}
            >
              <div
                className={
                  "absolute bg-dark text-white w-[40%] h-full left-[30%] p-3"
                }
              >
                <h3 className={"font-medium mb-3"}>
                  7-8-9-10-11-12-13-14-15-16-17-18
                </h3>
                <p className={"font-medium text-[14px]"}>Unique company code</p>
              </div>
            </div>
            <div
              className={"w-full relative bg-[#3232320A] h-20 rounded-[12px]"}
            >
              <div
                className={
                  "absolute bg-dark text-white w-[30%] h-full left-[70%] rounded-r-[12px] p-3"
                }
              >
                <h3 className={"font-medium mb-3"}>19-20</h3>
                <p className={"font-medium text-[14px]"}>Control ID </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          "sm:w-[486px] text-white text-[16px] sm:text-20 font-medium leading-7 "
        }
      >
        <h3 className={"sm:w-[401px]"}>
          {t("whatDoesTheLeiNumberRepresentDescription")}
        </h3>

        <div className={"flex flex-col  gap-10 sm:gap-[60px] mt-20"}>
          {aboutData.map((section, i) => (
            <div key={i} className={"flex items-center gap-5"}>
              <div
                className={
                  "min-w-[8px] min-h-[8px] rounded-full bg-white items-center"
                }
              />
              <p>{section}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutLei;
