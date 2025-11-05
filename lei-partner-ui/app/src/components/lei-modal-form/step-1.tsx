import React, { Dispatch, FC, SetStateAction, useEffect } from "react";
import { LeiFormDto } from "@/components/lei-modal-form/index";
import { CategoryProps } from "@/lib/api/category.api";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";

export interface Step1Props {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  packages: CategoryProps | null;
  categories: CategoryProps[] | null;
}

const Step1: FC<Step1Props> = ({ data, setData, packages, categories }) => {
  const { t } = useTranslation();

  const newPackage = data.formType === "new" ? categories?.[0] : categories?.[1];

  useEffect(() => {
    console.log("Step1 Data:", data);
    console.log("Step1 Category:", categories);
  }, []);

  return (
    <div className={"py-[60px] "}>
      <h3 className={"text-dark text-[24px] font-medium mb-[60px]"}>
        {t("step1")}
      </h3>
      <div
        className={
          "flex justify-between gap-7 max-[1050px]:flex-col max-[1050px]:gap-10"
        }
      >
        {newPackage?.items?.map((item) => (
          <label
            htmlFor={item.id}
            key={item.id}
            className={cn(
              "w-full border border-[#D7D7D7]  px-5 py-6 flex justify-between items-start relative",
              item.isBestSeller
                ? "rounded-[12px] rounded-tl-[0px]"
                : "rounded-[12px]",
            )}
          >
            {item.isBestSeller && (
              <div
                className={
                  "absolute -top-7 bg-primary text-white h-7 left-0 px-3 rounded-t-[12px] flex items-center justify-center"
                }
              >
                {t("bestProposition")}
              </div>
            )}
            <div className={"flex  gap-2 items-center"}>
              <input
                type={"radio"}
                className={"w-5 h-5 accent-green-600 "}
                id={item.id}
                name={"package"}
                checked={data.selectedCategoryItem?.id === item.id}
                onChange={() => {
                  setData((prevState) => ({
                    ...prevState,
                    selectedCategoryItem: item,
                  }));
                }}
              />
              <p className={"text-[20px] text-dark font-medium"}>
                {item.duration}
                {item.duration === 1 ? ` ${t("year")}` : ` ${t("years")}`}
              </p>
            </div>

            <div className={"flex flex-col items-end"}>
              <p className={"text-[20px] text-primary mb-1"}>
                {item.priceByYear}
                <span className={"text-[16px]  text-dark"}>
                  <span className={"text-primary"}>€</span> / {t("perYear")}
                </span>{" "}
              </p>
              <p className={"text-dark "}>
                {t("total")} {item.totalPrice}€
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default Step1;
