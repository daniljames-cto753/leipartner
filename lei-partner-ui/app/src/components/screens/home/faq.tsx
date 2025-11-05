import React, { FC, useState } from "react";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";
import { useTranslation } from "@/hooks/use-translation";

export interface FaqProps {}
export type FaqItemProps = {
  question: string;
  answer: string;
};
const Faq: FC<FaqProps> = () => {
  const { t } = useTranslation();
  const faqs: FaqItemProps[] = [
    {
      question: t("faqItemQuestion1"),
      answer: t("faqItemAnswer1"),
    },
    {
      question: t("faqItemQuestion2"),
      answer: t("faqItemAnswer2"),
    },
    {
      question: t("faqItemQuestion3"),
      answer: t("faqItemAnswer3"),
    },
    {
      question: t("faqItemQuestion4"),
      answer: t("faqItemAnswer4"),
    },
    {
      question: t("faqItemQuestion5"),
      answer: t("faqItemAnswer5"),
    },
    {
      question: t("faqItemQuestion6"),
      answer: t("faqItemAnswer6"),
    },
    {
      question: t("faqItemQuestion7"),
      answer: t("faqItemAnswer7"),
    },
    {
      question: t("faqItemQuestion8"),
      answer: t("faqItemAnswer8"),
    },
  ];
  return (
    <div
      className={
        "box my-[100px] sm:my-[200px] gap-14 sm:gap-32 flex justify-between max-[1200px]:flex-col"
      }
    >
      <div className={"min-w-max"}>
        <h2
          className={
            "text-primary font-bold leading-[44px]  text-[32px] sm:text-40 uppercase"
          }
        >
          {t("faqTitleLeft")}
          <br />{" "}
          <span className={"text-dark font-plusJakartaSans"}>
            {t("faqTitleRight")}
          </span>{" "}
        </h2>
      </div>

      <div className={"max-w-[1200px] w-full flex flex-col -mt-10"}>
        {faqs.map((faq, i) => (
          <FaqItem data={faq} key={i} />
        ))}
      </div>
    </div>
  );
};

const FaqItem = ({ data }: { data: FaqItemProps }) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div
      className={cn(
        " border-b  scroll-m-[200px]",
        open ? "border-b-primary" : "border-b-[#D7D7D7]"
      )}
      id={"faq"}
    >
      <div
        onClick={() => setOpen((prevState) => !prevState)}
        className={cn(
          "flex justify-between items-center py-5 sm:py-10 gap-5 font-medium  cursor-pointer  text-[16px] sm:text-[20px] min-[1200px]:text-[24px] leading-7",
          open ? "text-primary" : "text-[#252525]"
        )}
      >
        <h2 className="font-normal">{data.question}</h2>
        <Icons.ChevronDown
          className={cn(
            "w-[21px] h-[9px] trans",
            open ? "-rotate-90 [&>path]:!stroke-primary" : ""
          )}
        />
      </div>
      {open && (
        <div
          className={
            "mb-10 text-[#AAAAAA] max-w-[800px] font-medium max-sm:text-[14px]"
          }
        >
          {data.answer}
        </div>
      )}
    </div>
  );
};
export default Faq;
