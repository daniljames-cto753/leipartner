import React, {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { LeiFormDto } from "@/components/lei-modal-form/index";
import { CategoryProps } from "@/lib/api/category.api";
import { useTranslation } from "@/hooks/use-translation";
import Input from "./input";
import { useCheckVat } from "@/lib/api/queries";
import { useRouter } from "next/router";
export interface CheckDatasProps {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  packages: CategoryProps | null;
}

const CheckDatas: FC<CheckDatasProps> = ({ data, setData, packages }) => {
  const { t } = useTranslation();
  const [vatNumber, setVatNumber] = useState("");
  const { data: vatData, isLoading } = useCheckVat(vatNumber, !!vatNumber);
  const { locale } = useRouter();

  useEffect(() => {
    if (
      vatData?.data?.registration_info?.is_registered &&
      vatData?.data?.country_code?.toLowerCase() === locale?.split("-")[1]
    ) {
      setData((prevState) => ({
        ...prevState,
        vat: 0,
      }));
    } else {
      setData((prevState) => ({
        ...prevState,
        vat: 24,
      }));
    }
  }, [vatData]);

  return (
    <div
      className={
        "py-[60px] border-t border-t-[#D7D7D7] flex justify-between gap-10 max-mb:flex-col"
      }
    >
      <h3
        className={
          "text-dark text-[24px] font-medium min-w-max  mb:min-w-[312px] mb:w-[312px]"
        }
      >
        {t("checkDatas")}
      </h3>
      <div className={"w-full max-w-[885px] flex flex-col"}>
        {/* <div
          className={
            "flex justify-between min-h-[60px] rounded-[12px] items-center bg-[#F8F8F8] w-full px-5   max-[750px]:flex-col-reverse  max-[750px]:items-start  max-[750px]:py-4  max-[750px]:gap-2"
          }
        >
          <div className={"flex gap-3  sm:gap-5 items-center flex-wrap "}>
            {packages?.items?.map((item) => (
              <div
                className={"flex gap-2 items-center min-w-max"}
                key={item.id}
              >
                <input
                  type={"radio"}
                  name={"checkDatas"}
                  onChange={() => {
                    setData((prevState) => ({
                      ...prevState,
                      selectedCategoryItem: item,
                    }));
                  }}
                  checked={item.id === data.selectedCategoryItem?.id}
                  id={item.id + "/2"}
                  className={"w-5 h-5 accent-green-600"}
                />
                <label
                  htmlFor={item.id + "/2"}
                  className={" max-sm:text-[14px] text-dark"}
                >
                  {item.duration}
                  {item.duration === 1 ? ` ${t("year")}` : ` ${t("years")}`}
                </label>
              </div>
            ))}
          </div>

          <p className={"text-dark"}>{t("youCanChangeYourPlan")}</p>
        </div> */}

        {data.country !== "ee" && (
          <Input
            placeholder={t("vatNumber")}
            loading={isLoading}
            onChange={(e) => {
              const timeoutId = setTimeout(() => {
                setVatNumber(e.target.value);
              }, 300);
              return () => clearTimeout(timeoutId);
            }}
          />
        )}
        <div
          className={
            "flex justify-between items-center mt-7  h-[52px] bg-[#F8F8F8] px-5 rounded-[12px]"
          }
        >
          <div className={"flex gap-2 items-center min-w-max"}>
            <input
              type={"radio"}
              name={"normal"}
              checked={!data.fastTrack}
              id={"normal"}
              onChange={() => {
                setData((prevState) => ({
                  ...prevState,
                  fastTrack: false,
                }));
              }}
              className={"w-5 h-5 accent-green-600"}
            />
            <label
              htmlFor={"normal"}
              className={" max-sm:text-[14px] text-dark"}
            >
              {t("normal")}{" "}
              <span className="text-gray">{t("within24Hours")}</span>
            </label>
          </div>
          <p className={"text-dark font-medium"}>0 €</p>
        </div>

        <div
          className={
            "flex justify-between items-center mt-3  h-[52px] bg-[#F8F8F8] px-5 rounded-[12px]"
          }
        >
          <div className={"flex gap-2 items-center min-w-max"}>
            <input
              type={"radio"}
              name={"fast-track"}
              checked={data.fastTrack}
              id={"fast-track"}
              onChange={() => {
                setData((prevState) => ({
                  ...prevState,
                  fastTrack: true,
                }));
              }}
              className={"w-5 h-5 accent-green-600"}
            />
            <label
              htmlFor={"fast-track"}
              className={" max-sm:text-[14px] text-dark"}
            >
              {t("fastTrack")}{" "}
              <span className="text-gray">{t("inLessThan3Hours")}</span>
            </label>
          </div>
          <p className={"text-dark font-medium"}>15 €</p>
        </div>

        <div
          className={
            "flex justify-between items-center my-3 h-[52px] bg-[#F8F8F8] px-5 rounded-[12px]"
          }
        >
          <p className={"text-gray font-medium"}>
            {" "}
            {data?.selectedCategoryItem?.duration}
            {data?.selectedCategoryItem?.duration === 1
              ? ` ${t("year")}`
              : ` ${t("years")}`}
          </p>
          <p className={"text-dark font-medium"}>
            {data.selectedCategoryItem?.totalPrice} €
          </p>
        </div>
        <div
          className={
            "flex justify-between items-center my-3 h-[52px] bg-[#F8F8F8] px-5 rounded-[12px]"
          }
        >
          <p className={"text-gray font-medium"}> {t("taxes")}</p>
          <p className={"text-dark font-medium"}>
            {((data.selectedCategoryItem?.totalPrice as number) +
              (data.fastTrack ? 15 : 0)) *
              (data.vat / 100)}{" "}
            €
          </p>
        </div>
        <div
          className={
            "flex justify-between items-center my-3 h-[52px] bg-[#F8F8F8] px-5 rounded-[12px]"
          }
        >
          <p className={"text-gray font-medium"}> {t("companyName")}</p>
          <p className={"text-dark font-medium"}>{data.companyName}</p>
        </div>
        <div className={"flex items-center justify-between px-5"}>
          <h3 className={"text-[20px] sm:text-[24px] text-dark font-medium"}>
            {t("totalPrice")}
          </h3>
          <p className={"text-[20px] sm:text-[24px] text-dark font-medium"}>
            {((data.selectedCategoryItem?.totalPrice as number) +
              (data.fastTrack ? 15 : 0)) *
              (1 + data.vat / 100)}
            €
          </p>
        </div>
        <div className="flex px-5 mt-6">
          <label
            className={"items-center flex gap-2 justify-center"}
            htmlFor={"autoRenew"}
          >
            <input
              checked={data.autoRenew}
              onChange={(e) =>
                setData((prevState) => ({
                  ...prevState,
                  autoRenew: e.target.checked,
                }))
              }
              name={"autoRenew"}
              id={"agree"}
              type={"checkbox"}
              className={"w-5 h-5 accent-primary"}
            />
            {t("autoRenewal")}
          </label>
        </div>
      </div>
    </div>
  );
};

export default CheckDatas;
