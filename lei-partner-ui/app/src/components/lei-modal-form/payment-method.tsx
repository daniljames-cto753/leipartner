import React, {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { useTranslation } from "@/hooks/use-translation";
import { useGetPaymentMethods } from "@/lib/api/queries";
import Image from "next/image";
import { LeiFormDto } from "@/components/lei-modal-form/index";
import { cn } from "@/lib/utils";
import Dialog from "../ui/dialog";
import TermsPageEn from "@/pages/terms-conditions";
import { useLanguages } from "@/hooks/use-languages";
import TermsPageEt from "@/pages/muugitingimused";
import PolicyPageEn from "@/pages/privacy-policy";
import PolicyPageEt from "@/pages/privaatsuspoliitika";
import { useRouter } from "next/router";

export interface PaymentMethodProps {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  createLei(): void;
  errors: Record<string, string>;
}

const PaymentMethod: FC<PaymentMethodProps> = ({
  data,
  setData,
  createLei,
  errors,
}) => {
  const { t } = useTranslation();
  const { locale } = useRouter();

  const { selectedLanguage } = useLanguages();
  const [selectedLegalModal, setSelectedLegalModal] = useState<
    "termsAndConditions" | "policy" | null
  >(null);

  const { data: paymentMethods } = useGetPaymentMethods();
  const paymentMethodTypes = [
    ...(locale?.split("-")[1] === "ee"
      ? [
          {
            label: t("banklink"),
            value: "banklink",
          },
        ]
      : [
          {
            label: t("creditcard"),
            value: "creditcard",
          },
        ]),
    {
      label: t("invoice"),
      value: "invoice",
    },
  ];

  const legalModals = {
    termsAndConditions: {
      EN: <TermsPageEn />,
      ET: <TermsPageEt />,
    },
    policy: {
      EN: <PolicyPageEn />,
      ET: <PolicyPageEt />,
    },
  };

  useEffect(() => {
    setData((prev) => ({
      ...prev,
      paymentMethod: paymentMethodTypes[0]?.value as any,
    }));
  }, []);

  return (
    <>
      {!!selectedLegalModal && !!selectedLanguage && (
        <Dialog
          close={() => {
            setSelectedLegalModal(null);
          }}
          clickOutside={true}
          className="!h-[calc(100vh-100px)] overflow-y-auto [&>div>div>div]:w-full px-[100px] hidden-scrollbar"
        >
          {/* @ts-ignore */}
          {legalModals[selectedLegalModal][selectedLanguage]}
        </Dialog>
      )}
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
          {t("chooseAPaymentMethod")}
        </h3>
        <div className={"w-full max-w-[885px] flex flex-col"}>
          <div
            className={
              "flex justify-between min-h-[60px] rounded-[12px] items-center bg-[#F8F8F8] w-full px-5  max-[750px]:flex-col-reverse  max-[750px]:items-start  max-[750px]:py-4  max-[750px]:gap-2 "
            }
          >
            <div className={"flex gap-3  sm:gap-5 items-center  flex-wrap"}>
              {paymentMethodTypes.map((type, i) => (
                <div className={"flex gap-2 items-center min-w-max"} key={i}>
                  <input
                    type={"radio"}
                    name={"paymentMethodTye"}
                    id={type.value + "/3"}
                    onChange={(e) => {
                      if (type.value === data.paymentMethod) return;

                      setData((prevState) => ({
                        ...prevState,
                        paymentMethod: type.value as
                          | "banklink"
                          | "creditcard"
                          | "invoice",
                        selectedBankLink: null,
                      }));
                    }}
                    checked={data.paymentMethod === type.value}
                    className={"w-5 h-5 accent-green-600"}
                  />
                  <label
                    htmlFor={type.value + "/3"}
                    className={"text-dark max-sm:text-[14px]"}
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>

            <p className={"text-dark"}> {t("chooseAPaymentMethod")}</p>
          </div>
          {data.paymentMethod === "banklink" && (
            <div
              className={
                "grid  min-[350px]:grid-cols-2 min-[500px]:grid-cols-3 sm:grid-cols-4 min-[900px]:grid-cols-3   min-[1000px]:grid-cols-4 gap-3 my-6"
              }
            >
              {paymentMethods?.data?.paymentMethods?.paymentInitiation?.setup[
                "EE"
              ]?.paymentMethods.map((paymentMethod) => (
                <div
                  onClick={() => {
                    setData((prevState) => ({
                      ...prevState,
                      banklink: paymentMethod.code,
                    }));
                  }}
                  key={paymentMethod.code}
                  className={cn(
                    "flex items-center   justify-center h-[120px] w-full  rounded-[12px] cursor-pointer trans ",
                    data.banklink === paymentMethod.code
                      ? "border-primary border-2"
                      : "border border-borderGray hover:border-primary"
                  )}
                >
                  <Image
                    src={paymentMethod.logoUrl}
                    alt={paymentMethod.name}
                    width={100}
                    height={100}
                  />
                </div>
              ))}
            </div>
          )}
          {data.paymentMethod === "creditcard" && (
            <div className={" my-6"}>
              <Image
                src={
                  paymentMethods?.data?.paymentMethods?.cardPayments
                    ?.logoUrl as string
                }
                alt={"card payment"}
                width={300}
                height={200}
              />
            </div>
          )}
          {data.paymentMethod === "invoice" && (
            <div
              className={
                "h-40 my-5 flex items-center justify-center rounded-lg bg-[#f8f8f8] text-[#aaa]"
              }
            >
              <span className="w-[360px]">{t("invoiceNoticeText")}</span>
            </div>
          )}
          <button
            onClick={createLei}
            className={`bg-dark text-20 w-full h-[64px] rounded-[12px] border ${
              Object.keys(errors).length
                ? "text-[#FF3F3F] border-[#FF3F3F]"
                : "text-white border-transparent"
            }`}
          >
            {t("pay")}
          </button>
          <div>
            {" "}
            <label
              className={cn(
                "text-[14px] items-center mt-7 flex gap-2 justify-center",
                errors?.agreement ? "text-[#FF3F3F] font-medium" : ""
              )}
              htmlFor={"IAgreeWith"}
            >
              <input
                checked={data.agreement}
                onChange={(e) =>
                  setData((prevState) => ({
                    ...prevState,
                    agreement: e.target.checked,
                  }))
                }
                name={"IAgreeWith"}
                id={"IAgreeWith"}
                type={"checkbox"}
                className={"w-5 h-5 accent-primary rounded-[6px] flex"}
              />{" "}
              {t("IAgreeWith")}
              <div
                onClick={() => setSelectedLegalModal("policy")}
                className="underline"
              >
                {t("privacyPolicy")}
              </div>
              {t("and")}
              <div
                onClick={() => setSelectedLegalModal("termsAndConditions")}
                className="underline"
              >
                {t("termsAndConditions")}
              </div>
            </label>
            {Object.keys(errors).length ? (
              <p className="text-sm text-[#FF3F3F] text-center mt-1">
                {t("fillTheRequiredFields")}
              </p>
            ) : null}
          </div>
          <div className="h-[100px] w-full" />
        </div>
      </div>
    </>
  );
};

export default PaymentMethod;
