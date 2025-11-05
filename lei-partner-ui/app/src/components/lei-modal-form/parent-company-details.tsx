import React, {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import Input from "@/components/lei-modal-form/input";
import SwitchField from "@/components/lei-modal-form/switch-field";
import { LeiFormDto } from "@/components/lei-modal-form/index";
import { Icons } from "@/components/icons";
import { useTranslation } from "@/hooks/use-translation";
import Dialog from "../ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import YesNoField from "./radio-buttons";
import { cn, isBoolean, isBooleanAndTrue } from "@/lib/utils";
import { RapidleiApi, SearchItemProps } from "@/lib/api/rapidlei.api";
import { useRouter } from "next/router";

export interface ParentCompanyDetailsProps {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  errors: Record<string, any>;
}

const accountingStandards = [
  "US Generally Accepted Accounting Principles",
  "International Financial Reporting Standard",
  "Local Accounting Standard",
  "Government Accounting Standard",
];

const documentationTypes = [
  "Financial Statements or Accounts Filing",
  "Regulatory Filing",
  "Supporting Documentation for the preparation of Consolidated Financial Statements",
  "Contractual Evidence of the Relationship",
  "Other Official Documentation that validates the relationship",
];

const ParentCompanyDetails: FC<ParentCompanyDetailsProps> = ({
  data,
  setData,
  errors,
}) => {
  const { t } = useTranslation();
  const reasons = [
    {
      title: t("nonPublicItemTitle1"),
      description: t("nonPublicItemDescription1"),
    },
    {
      title: t("nonPublicItemTitle2"),
      description: t("nonPublicItemDescription2"),
    },
    {
      title: t("nonPublicItemTitle3"),
      description: t("nonPublicItemDescription3"),
    },
    {
      title: t("nonPublicItemTitle4"),
      description: t("nonPublicItemDescription4"),
    },
  ];

  return (
    <div
      className={
        "py-[60px] border-t border-t-[#D7D7D7]  flex gap-8 max-[1050px]:flex-col  "
      }
    >
      <div className={"min-[1050px]:w-[49%]"}>
        <h3 className={"text-dark text-[24px] font-medium min-w-max   mb-6"}>
          {t("informationParentCompany")}
        </h3>
        <div className={"w-full max-w-[885px] flex flex-col   gap-y-7"}>
          <YesNoField
            label={t("formSecondLevelDataAvailableLabel")}
            className={
              "py-12 mb-[60px] max-sm:flex-col-reverse max-sm:items-start"
            }
            value={data.directCompanySecondLevel}
            onChange={(value) => {
              if (typeof value === "boolean") {
                setData((prevState) => ({
                  ...prevState,
                  directCompanySecondLevel: value,
                }));
              }
            }}
            error={errors.directCompanySecondLevel}
          />
          {typeof data.directCompanySecondLevel === "boolean" &&
            (data.directCompanySecondLevel ? (
              <Level2Data
                data={data}
                setData={setData}
                errors={errors}
                type="directCompany"
              />
            ) : (
              <div
                className={"w-full py-10 px-[26px] bg-[#F8F8F8] rounded-[20px]"}
              >
                <h3 className={"text-[20px] text-dark font-medium mb-10"}>
                  {t("motherDaughterRelationshipReason")}
                </h3>
                <div className={"flex gap-3 items-center mb-10"}>
                  <Icons.Info />
                  <p className={"text-primary text-[20px] font-medium"}>
                    {t("nonPublic")}{" "}
                    <span className={"text-dark"}>
                      - {t("allOfTheFollowing")}:
                    </span>
                  </p>
                </div>
                <div className={"ml-9 flex flex-col gap-7 max-w-[648px]"}>
                  {reasons.map((reason, i) => (
                    <div key={i}>
                      <div className={"flex gap-2 items-center mb-3.5 "}>
                        <div className={"w-1.5 h-1.5 bg-dark rounded-full"} />
                        <p className={"text-dark font-medium leading-[22.4px]"}>
                          {" "}
                          {reason.title}
                        </p>
                      </div>

                      <p
                        className={
                          "text-[#AAAAAA] font-medium ml-4 leading-[22.4px]"
                        }
                      >
                        {reason.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
      {isBoolean(data.isTheParentCompanyUltimateConsolidationParent) &&
        !data.isTheParentCompanyUltimateConsolidationParent && (
          <>
            <div className={"min-[1050px]:w-[49%]"}>
              <h3
                className={"text-dark text-[24px] font-medium min-w-max   mb-6"}
              >
                {t("informationUltimateParentCompany")}
              </h3>
              <div className={"w-full max-w-[885px] flex flex-col   gap-y-7"}>
                <YesNoField
                  label={t("formSecondLevelDataAvailableLabel") + "!"}
                  className={
                    "py-12 mb-[60px] max-sm:flex-col-reverse max-sm:items-start"
                  }
                  value={data.ultimateCompanySecondLevel}
                  onChange={(value) => {
                    if (typeof value === "boolean") {
                      setData((prevState) => ({
                        ...prevState,
                        ultimateCompanySecondLevel: value,
                      }));
                    }
                  }}
                />
                {typeof data.ultimateCompanySecondLevel === "boolean" ? (
                  data.ultimateCompanySecondLevel ? (
                    <Level2Data
                      data={data}
                      setData={setData}
                      errors={errors}
                      type="ultimateCompany"
                    />
                  ) : (
                    <div
                      className={
                        "w-full py-10 px-[26px] bg-[#F8F8F8] rounded-[20px]"
                      }
                    >
                      <h3 className={"text-[20px] text-dark font-medium mb-10"}>
                        {t("motherDaughterRelationshipReason")}
                      </h3>
                      <div className={"flex gap-3 items-center mb-10"}>
                        <Icons.Info />
                        <p className={"text-primary text-[20px] font-medium"}>
                          {t("nonPublic")}{" "}
                          <span className={"text-dark"}>
                            - {t("allOfTheFollowing")}:
                          </span>
                        </p>
                      </div>
                      <div className={"ml-9 flex flex-col gap-7 max-w-[648px]"}>
                        {reasons.map((reason, i) => (
                          <div key={i}>
                            <div className={"flex gap-2 items-center mb-3.5 "}>
                              <div
                                className={"w-1.5 h-1.5 bg-dark rounded-full"}
                              />
                              <p
                                className={
                                  "text-dark font-medium leading-[22.4px]"
                                }
                              >
                                {" "}
                                {reason.title}
                              </p>
                            </div>

                            <p
                              className={
                                "text-[#AAAAAA] font-medium ml-4 leading-[22.4px]"
                              }
                            >
                              {reason.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ) : null}
              </div>
            </div>
          </>
        )}
    </div>
  );
};

function Level2Data({
  data,
  setData,
  type,
  errors,
}: {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  type: "directCompany" | "ultimateCompany";
  errors: Record<string, any>;
}) {
  const entityTypes = [
    { value: "General", label: "general" },
    { value: "Sole Proprietor", label: "soleProprietor" },
    { value: "Fund", label: "fund" },
    { value: "Will/Pension", label: "will_pension" },
    { value: "Trust", label: "trust" },
    { value: "Other", label: "other" },
  ];

  const countries = {
    dk: "Denmark (DK)",
    ee: "Estonia (EE)",
    gb: "United Kingdom (GB)",
    ie: "Ireland (IE)",
    lu: "Luxembourg (LU)",
    nl: "Netherlands (NL)",
    lv: "Latvia (LV)",
    lt: "Lithuania (LT)",
    mt: "Malta (MT)",
  };

  const [accountingPeriods, setAccountingPeriods] = useState<
    Record<string, string>[]
  >([]);

  const [relationshipPeriods, setRelationshipPeriods] = useState<
    Record<string, string>[]
  >([]);

  const [evidencePeriods, setEvidencePeriods] = useState<
    Record<string, string>[]
  >([]);

  const [isAccountingDialog, setIsAccountingDialog] = useState<boolean>(false);
  const [isRelationshipDialog, setIsRelationshipDialog] =
    useState<boolean>(false);

  const [isEvidenceDialog, setIsEvidenceDialog] = useState<boolean>(false);

  const [accountingData, setAccountingData] = useState({
    startDate: "",
    endDate: "",
  });
  const [accountingErrors, setAccountingErrors] = useState({
    startDate: "",
    endDate: "",
  });

  const [relationshipData, setRelationhipData] = useState({
    startDate: "",
  });
  const [relationshipErrors, setRelationhipErrors] = useState({
    startDate: "",
  });

  const [evidenceData, setEvidenceData] = useState({
    startDate: "",
    endDate: "",
  });
  const [evidenceErrors, setEvidenceError] = useState({
    startDate: "",
    endDate: "",
  });

  const [companies, setCompanies] = useState<SearchItemProps[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [showTable, setShowTable] = useState<boolean>(false);
  const [searchCompanyName, setSearchCompanyName] = useState<string>("");

  const [selectedAccountingStandard, setSelectedAccountingStandard] =
    useState("");
  const [selectedDocumentationType, setSelectedDocumentationType] =
    useState("");

  const [isLei, setIsLei] = useState<boolean | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [valueFromInput, setValueFromInput] = useState<boolean>(false);

  const { locale } = useRouter();
  const tableRef = useRef<any>(null);
  const { t } = useTranslation();

  const handleSearch = (e: any) => {
    e.preventDefault();
    setLoading(true);
    locale &&
      // GleifApi.globalCompanySearch(debounceValue, locale?.split("-")[1])
      RapidleiApi.postPreSubmission({
        keyword: searchCompanyName,
        legalJurisdiction: locale?.split("-")[1],
      })
        .then((res) => {
          setCompanies(res.data.searchResults);
        })
        .finally(() => {
          setLoading(false);
          setValueFromInput(false);
          setShowTable(true);
          tableRef?.current?.scrollIntoView({
            behavior: "smooth",
          });
        });
  };

  useEffect(() => {
    setData((prev) => ({
      ...prev,
      [type]: {
        ...prev?.[type],
        accountingPeriods,
        relationshipPeriods,
        validityPeriods: evidencePeriods,
        accountingStandard: selectedAccountingStandard,
        validationReference: selectedDocumentationType,
      },
    }));
  }, [
    accountingPeriods,
    evidencePeriods,
    relationshipPeriods,
    selectedAccountingStandard,
    selectedDocumentationType,
  ]);

  return (
    <>
      <YesNoField
        label={t("directCompanyHasLei")}
        value={isLei}
        onChange={(value) => {
          setData((prev) => ({
            ...prev,
            directCompany: {
              ...prev?.[type],
              type: value ? "lei" : "name",
            },
          }));
          setIsLei(value);
        }}
        error={errors?.[type]?.type}
      />

      {isBoolean(isLei) ? (
        isLei ? (
          <>
            <Input
              placeholder={"Lei number*"}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  directCompany: {
                    ...prev?.[type],
                    directParentLEI: e.target.value,
                  },
                }))
              }
              error={errors?.[type]?.directParentLEI}
            />

            <div className="flex flex-col gap-3">
              <h2
                className={`text-[25px] ${
                  errors?.[type]?.accountingPeriods && "text-red-600"
                }`}
              >
                {t("accountingPeriods")}*
              </h2>
              <p className="text-gray">{t("addAnnualAccountingPeriod")}</p>
              <div className="flex flex-col">
                <table className="w-full text-left border-collapse border border-[#d9d9d9] col-span-2">
                  <thead className="bg-[#f8f8f8]">
                    <tr className="text-[#aaa] font-thin [&>th]:py-6 [&>th]:px-4">
                      <th className=" border border-[#d9d9d9]">
                        {t("periodType")}
                      </th>
                      <th className=" border border-[#d9d9d9]">
                        {t("startDate")}
                      </th>
                      <th className=" border border-[#d9d9d9]">
                        {t("endDate")}
                      </th>
                      <th className=" border border-[#d9d9d9]">
                        <button
                          onClick={() => {
                            setIsAccountingDialog(true);
                          }}
                          className="w-10 h-10 text-[25px] text-white bg-primary rounded-lg"
                        >
                          +
                        </button>
                      </th>
                    </tr>
                  </thead>

                  {accountingPeriods.length ? (
                    <tbody>
                      {accountingPeriods.map((period, key) => (
                        <>
                          <td className="p-4 border border-[#d9d9d9]">
                            {t("accountingPeriods")}
                          </td>
                          <td className="p-4 border border-[#d9d9d9]">
                            {period.startDate}
                          </td>
                          <td className="p-4 border border-[#d9d9d9]">
                            {period.endDate}
                          </td>
                          <td>
                            <button
                              onClick={() => {
                                setAccountingPeriods((prevArray) =>
                                  prevArray.filter((_, index) => index !== key)
                                );
                              }}
                              className="w-10 h-10 text-[25px] text-white bg-gray rounded-lg flex items-center justify-center ml-3"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-trash-2"
                              >
                                <path d="M3 6h18" />
                                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                <line x1={10} x2={10} y1={11} y2={17} />
                                <line x1={14} x2={14} y1={11} y2={17} />
                              </svg>
                            </button>
                          </td>
                        </>
                      ))}
                    </tbody>
                  ) : null}
                </table>
                {!accountingPeriods.length ? (
                  <div className="flex items-center pl-5 py-8 bg-[#f8f8f8] border border-[#d9d9d9] border-t-0">
                    {t("addAccountingPeriod")}
                  </div>
                ) : null}
                {isAccountingDialog ? (
                  <Dialog
                    close={() => {
                      setAccountingData({ startDate: "", endDate: "" });
                      setAccountingErrors({ startDate: "", endDate: "" });
                      setIsAccountingDialog(false);
                    }}
                    clickOutside
                    className="h-fit max-w-[600px] mx-auto"
                  >
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        let shouldSubmit = true;
                        if (!accountingData.startDate) {
                          setAccountingErrors((prev) => ({
                            ...prev,
                            startDate: "Start date is required",
                          }));
                          shouldSubmit = false;
                        }
                        if (!accountingData.endDate) {
                          setAccountingErrors((prev) => ({
                            ...prev,
                            endDate: "End date is required",
                          }));
                          shouldSubmit = false;
                        }

                        if (shouldSubmit) {
                          setAccountingPeriods((prev) =>
                            prev.length
                              ? [...prev, accountingData]
                              : [accountingData]
                          );

                          setAccountingData({ startDate: "", endDate: "" });
                          setAccountingErrors({
                            startDate: "",
                            endDate: "",
                          });
                          setIsAccountingDialog(false);
                        }
                      }}
                      className="p-5 flex flex-col gap-5"
                    >
                      <h2 className="text-[25px]">
                        {t("confirmAccountingPeriod")}
                      </h2>
                      <p>{t("allLegalEntityRelationshipRecords")}</p>
                      <Input
                        type="date"
                        placeholder={t("startDate") + "*"}
                        value={accountingData.startDate}
                        error={accountingErrors.startDate}
                        onChange={(e) =>
                          setAccountingData((prev) => ({
                            ...prev,
                            startDate: e.target.value,
                          }))
                        }
                      />
                      <Input
                        type="date"
                        placeholder={t("endDate") + "*"}
                        value={accountingData.endDate}
                        error={accountingErrors.endDate}
                        onChange={(e) =>
                          setAccountingData((prev) => ({
                            ...prev,
                            endDate: e.target.value,
                          }))
                        }
                      />
                      <button className="text-[18px] text-white bg-primary rounded-lg py-3">
                        {t("submit")}
                      </button>
                    </form>
                  </Dialog>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[25px]">
                {t("companyStructureValidationInformation")}
              </h2>
              <p className="text-gray">{t("needToKnowAccountingStandarts")}</p>

              <p>{t("accountingStandart")} *</p>
              <Select
                // @ts-ignore
                value={selectedAccountingStandard}
                onValueChange={(value: string) => {
                  setSelectedAccountingStandard(value);
                }}
                // disabled
              >
                <SelectTrigger
                  className={`h-16 col-span-1 ${
                    errors?.[type]?.accountingStandard && "!border-red-600"
                  }`}
                >
                  <SelectValue placeholder={""} />
                </SelectTrigger>
                <SelectContent side="bottom" className="z-[999] bg-white">
                  {accountingStandards.map((standart) => (
                    <SelectItem key={standart} value={`${standart}`}>
                      {standart}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <p>{t("validationDocuments")} *</p>
              <Select
                // @ts-ignore
                value={selectedDocumentationType}
                onValueChange={(value: string) => {
                  setSelectedDocumentationType(value);
                }}
                // disabled
              >
                <SelectTrigger
                  className={`h-16 col-span-1 ${
                    errors?.[type]?.validationReference && "!border-red-600"
                  }`}
                >
                  <SelectValue placeholder={""} />
                </SelectTrigger>
                <SelectContent side="bottom" className="z-[999] bg-white">
                  {documentationTypes.map((standart) => (
                    <SelectItem key={standart} value={`${standart}`}>
                      {standart}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                placeholder={t("validationDocumentReference")}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    directCompany: {
                      ...prev?.[type],
                      validationReference: e.target.value,
                    },
                  }))
                }
                error={errors?.[type]?.validationReference}
              />

              <Input
                type="number"
                placeholder={t("ownershipIn")}
                onChange={(e) => {
                  setData((prev) => ({
                    ...prev,
                    directCompany: {
                      ...prev?.[type],
                      ownership: e.target.value,
                    },
                  }));
                }}
                error={errors?.[type]?.ownership}
              ></Input>

              <div className="flex flex-col gap-3">
                <h2
                  className={`text-[25px] ${
                    errors?.[type]?.relationshipPeriods && "text-red-600"
                  }`}
                >
                  {t("relationshipPeriods")}*
                </h2>
                <p className="text-gray">{t("finallyRelationshipPeriods")}</p>
                <div className="flex flex-col">
                  <table className="w-full text-left border-collapse border border-[#d9d9d9] col-span-2">
                    <thead className="bg-[#f8f8f8]">
                      <tr className="text-[#aaa] font-thin [&>th]:py-6 [&>th]:px-4">
                        <th className=" border border-[#d9d9d9]">
                          {t("periodType")}
                        </th>
                        <th className=" border border-[#d9d9d9]">
                          {t("startDate")}
                        </th>
                        <th className=" border border-[#d9d9d9]">
                          {t("endDate")}
                        </th>
                        <th className=" border border-[#d9d9d9]">
                          <button
                            onClick={() => {
                              setIsRelationshipDialog(true);
                            }}
                            className="w-10 h-10 text-[25px] text-white bg-primary rounded-lg"
                          >
                            +
                          </button>
                        </th>
                      </tr>
                    </thead>

                    {relationshipPeriods.length ? (
                      <tbody>
                        {relationshipPeriods.map((period, key) => (
                          <>
                            <td className="p-4 border border-[#d9d9d9]">
                              {t("accountingPeriods")}
                            </td>
                            <td className="p-4 border border-[#d9d9d9]">
                              {period.startDate}
                            </td>
                            <td className="p-4 border border-[#d9d9d9]">
                              {period.endDate}
                            </td>
                            <td>
                              <button
                                onClick={() => {
                                  setRelationshipPeriods((prevArray) =>
                                    prevArray.filter(
                                      (_, index) => index !== key
                                    )
                                  );
                                }}
                                className="w-10 h-10 text-[25px] text-white bg-gray rounded-lg flex items-center justify-center ml-3"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-trash-2"
                                >
                                  <path d="M3 6h18" />
                                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                  <line x1={10} x2={10} y1={11} y2={17} />
                                  <line x1={14} x2={14} y1={11} y2={17} />
                                </svg>
                              </button>
                            </td>
                          </>
                        ))}
                      </tbody>
                    ) : null}
                  </table>
                  {!relationshipPeriods.length ? (
                    <div className="flex items-center pl-5 py-8 bg-[#f8f8f8] border border-[#d9d9d9] border-t-0">
                      {t("addRelationshipPeriod")}
                    </div>
                  ) : null}
                  {isRelationshipDialog ? (
                    <Dialog
                      close={() => {
                        setRelationhipData({ startDate: "" });
                        setRelationhipErrors({ startDate: "" });
                        setIsRelationshipDialog(false);
                      }}
                      clickOutside
                      className="h-fit max-w-[600px] mx-auto"
                    >
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          let shouldSubmit = true;
                          if (!relationshipData.startDate) {
                            setRelationhipErrors((prev) => ({
                              ...prev,
                              startDate: "Start date is required",
                            }));
                            shouldSubmit = false;
                          }

                          if (shouldSubmit) {
                            setRelationshipPeriods((prev) =>
                              prev.length
                                ? [...prev, relationshipData]
                                : [relationshipData]
                            );

                            setRelationhipData({ startDate: "" });
                            setRelationhipErrors({
                              startDate: "",
                            });
                            setIsRelationshipDialog(false);
                          }
                        }}
                        className="p-5 flex flex-col gap-5"
                      >
                        <h2 className="text-[25px]">
                          {t("relationshipPeriods").toUpperCase()}
                        </h2>
                        <p>{t("dateRelationshipBegun")}</p>
                        <Input
                          type="date"
                          placeholder={t("startDate") + "*"}
                          value={relationshipData.startDate}
                          error={relationshipErrors.startDate}
                          onChange={(e) =>
                            setRelationhipData((prev) => ({
                              ...prev,
                              startDate: e.target.value,
                            }))
                          }
                        />

                        <button className="text-[18px] text-white bg-primary rounded-lg py-3">
                          {t("submit")}
                        </button>
                      </form>
                    </Dialog>
                  ) : null}
                </div>
              </div>

              {selectedDocumentationType === "Regulatory Filing" ? (
                <div className="flex flex-col gap-3">
                  <h2 className="text-[25px]">
                    {t("validityPeriodOfDocumentaryEvidence")}*
                  </h2>
                  <p className="text-gray">{t("finallyRelationshipPeriods")}</p>
                  <div className="flex flex-col">
                    <table className="w-full text-left border-collapse border border-[#d9d9d9] col-span-2">
                      <thead className="bg-[#f8f8f8]">
                        <tr className="text-[#aaa] font-thin [&>th]:py-6 [&>th]:px-4">
                          <th className=" border border-[#d9d9d9]">
                            {t("periodType")}
                          </th>
                          <th className=" border border-[#d9d9d9]">
                            {t("startDate")}
                          </th>
                          <th className=" border border-[#d9d9d9]">
                            {t("endDate")}
                          </th>
                          <th className=" border border-[#d9d9d9]">
                            <button
                              onClick={() => {
                                setIsEvidenceDialog(true);
                              }}
                              className="w-10 h-10 text-[25px] text-white bg-primary rounded-lg"
                            >
                              +
                            </button>
                          </th>
                        </tr>
                      </thead>

                      {evidencePeriods.length ? (
                        <tbody>
                          {evidencePeriods.map((period, key) => (
                            <>
                              <td className="p-4 border border-[#d9d9d9]">
                                {t("accountingPeriods")}
                              </td>
                              <td className="p-4 border border-[#d9d9d9]">
                                {period.startDate}
                              </td>
                              <td className="p-4 border border-[#d9d9d9]">
                                {period.endDate}
                              </td>
                              <td>
                                <button
                                  onClick={() => {
                                    setEvidencePeriods((prevArray) =>
                                      prevArray.filter(
                                        (_, index) => index !== key
                                      )
                                    );
                                  }}
                                  className="w-10 h-10 text-[25px] text-white bg-gray rounded-lg flex items-center justify-center ml-3"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-trash-2"
                                  >
                                    <path d="M3 6h18" />
                                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                    <line x1={10} x2={10} y1={11} y2={17} />
                                    <line x1={14} x2={14} y1={11} y2={17} />
                                  </svg>
                                </button>
                              </td>
                            </>
                          ))}
                        </tbody>
                      ) : null}
                    </table>
                    {!evidencePeriods.length ? (
                      <div className="flex items-center pl-5 py-8 bg-[#f8f8f8] border border-[#d9d9d9] border-t-0">
                        {t("addValidityPeriod")}
                      </div>
                    ) : null}
                    {isEvidenceDialog ? (
                      <Dialog
                        close={() => {
                          setEvidenceData({ startDate: "", endDate: "" });
                          setEvidenceError({ startDate: "", endDate: "" });
                          setIsEvidenceDialog(false);
                        }}
                        clickOutside
                        className="h-fit max-w-[600px] mx-auto"
                      >
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            let shouldSubmit = true;
                            if (!relationshipData.startDate) {
                              setEvidenceError((prev) => ({
                                ...prev,
                                startDate: "Start date is required",
                              }));
                              shouldSubmit = false;
                            }

                            if (shouldSubmit) {
                              setEvidencePeriods((prev) =>
                                prev.length
                                  ? [...prev, accountingData]
                                  : [accountingData]
                              );

                              setEvidenceData({
                                startDate: "",
                                endDate: "",
                              });
                              setEvidenceError({
                                startDate: "",
                                endDate: "",
                              });
                              setIsEvidenceDialog(false);
                            }
                          }}
                          className="p-5 flex flex-col gap-5"
                        >
                          <h2 className="text-[25px]">
                            {t("validityPeriodOfDocumentaryEvidence")}
                          </h2>
                          <p>{t("datesThatCover")}</p>
                          <Input
                            type="date"
                            placeholder={t("startDate") + "*"}
                            value={evidenceData.startDate}
                            error={evidenceErrors.startDate}
                            onChange={(e) =>
                              setRelationhipData((prev) => ({
                                ...prev,
                                startDate: e.target.value,
                              }))
                            }
                          />
                          <Input
                            type="date"
                            placeholder={t("endDate") + "*"}
                            value={evidenceData.endDate}
                            error={evidenceErrors.endDate}
                            onChange={(e) =>
                              setEvidenceData((prev) => ({
                                ...prev,
                                startDate: e.target.value,
                              }))
                            }
                          />
                          <button className="text-[18px] text-white bg-primary rounded-lg py-3">
                            {t("submit")}
                          </button>
                        </form>
                      </Dialog>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <h3
              className={
                "text-dark text-[24px] font-medium min-w-max mb:min-w-[312px] mb:w-[312px] col-span-2"
              }
            >
              {t("letsLocateTheDetails")}
            </h3>
            <p className={"col-span-2 text-[#AAAAAA] font-medium my-[-18px]"}>
              {t("enterLegalEntityName")}
            </p>

            <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-[23px]">
              <Select
                // @ts-ignore
                value={countries[country]}
                onValueChange={(value: string) => {
                  const selection = value.match(/\((.*?)\)/);
                  setCountry(selection ? selection[1].toLowerCase() : "gb");
                }}
                // disabled
              >
                <SelectTrigger className="h-16 col-span-1">
                  <SelectValue placeholder={t("country")} />
                </SelectTrigger>
                <SelectContent side="bottom" className="z-[999] bg-white">
                  {Object.values(countries).map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={data.entityType}
                onValueChange={(value: string) => {
                  // setEntityType(value);
                  setData((prev) => ({ ...prev, entityType: value }));
                }}
              >
                <SelectTrigger className="h-16 col-span-1">
                  <SelectValue placeholder={t("entity")} />
                </SelectTrigger>
                <SelectContent side="bottom" className="z-[999] bg-white">
                  {entityTypes.map((type) => (
                    <SelectItem key={type.value} value={`${type.value}`}>
                      {t(type.label)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <form
                onSubmit={handleSearch}
                className="col-span-2 flex flex-col gap-[23px]"
              >
                <div ref={tableRef} className="col-span-1 sm:col-span-2">
                  <Input
                    placeholder={t("formCompanyNameLabel")}
                    // loading={loading}
                    error={""}
                    value={searchCompanyName}
                    className="col-span-2"
                    // disabled={loading}
                    onChange={(e) => {
                      // setData((prevState) => ({
                      //   ...prevState,
                      //   companyName: e.target.value,
                      // }));
                      setSearchCompanyName(e.target.value);
                      setValueFromInput(true);
                    }}
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className={`bg-dark text-white text-20 w-full h-[64px] rounded-[12px] col-span-2 disabled:bg-opacity-80`}
                >
                  <div className="flex gap-3 items-center justify-center">
                    {loading ? (
                      <svg
                        aria-hidden="true"
                        className={cn(
                          "w-6 h-6 text-gray-300 animate-spin dark:text-white fill-primary"
                        )}
                        viewBox="0 0 100 101"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                          className="fill-primary"
                        />
                        <path
                          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                          className="fill-dark"
                        />
                      </svg>
                    ) : (
                      <span>{t("search")}</span>
                    )}
                  </div>
                </button>
              </form>
              {showTable && (
                <>
                  <h3
                    className={
                      "text-dark text-[24px] font-medium min-w-max mb:min-w-[312px] mb:w-[312px] col-span-2"
                    }
                  >
                    {t("letsLocateTheDetails")}
                  </h3>
                  <p
                    className={
                      "col-span-2 text-[#AAAAAA] font-medium mt-[-18px]"
                    }
                  >
                    {t("enterLegalEntityName")}
                  </p>
                  {companies?.length ? (
                    <div className="flex flex-col gap-6 col-span-2">
                      <div className="max-h-[400px] overflow-auto">
                        <table className="w-full text-left border-collapse border border-[#d9d9d9] col-span-2">
                          <thead className="bg-[#f8f8f8]">
                            <tr className="text-[#aaa] font-thin [&>th]:py-6 [&>th]:px-4">
                              <th className=" border border-[#d9d9d9]">
                                {t("companyTitle")}
                              </th>
                              <th className=" border border-[#d9d9d9]">
                                {t("companyNumber")}
                              </th>
                              <th className=" border border-[#d9d9d9]">
                                {t("jurisdiction")}
                              </th>
                              <th className=" border border-[#d9d9d9]">
                                {t("seach")}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {companies.map((company, index) => (
                              <tr
                                key={index}
                                className="hover:bg-gray-50 [&>td]:text-[#323232]"
                              >
                                <td className="p-4 border border-[#d9d9d9]">
                                  {company.companyName}
                                </td>
                                <td className="p-4 border border-[#d9d9d9]">
                                  {company.companyNumber}
                                </td>
                                <td className="p-4 border border-[#d9d9d9]">
                                  {country.toUpperCase()}
                                </td>
                                <td className="p-4 border border-[#d9d9d9]">
                                  <div className=" flex gap-2 items-center">
                                    <label className="inline-flex items-center cursor-pointer">
                                      <input
                                        type="radio"
                                        name="company"
                                        value={company.companyNumber}
                                        checked={
                                          selectedCompany ===
                                          company.companyNumber
                                        }
                                        onChange={() => {
                                          setSelectedCompany(
                                            company.companyNumber
                                          );
                                          setData((prev) => ({
                                            ...prev,
                                            [type]: {
                                              companyName: company.companyName,
                                              companyNumber:
                                                company.companyNumber,
                                              jurisdiction:
                                                company.legalJurisdiction,
                                              type: "name",
                                            },
                                          }));
                                        }}
                                        className="hidden"
                                      />
                                      <span
                                        className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${
                                          selectedCompany ===
                                          company.companyNumber
                                            ? "border-primary"
                                            : "border-black"
                                        }`}
                                      >
                                        {selectedCompany ===
                                          company.companyNumber && (
                                          <span className="w-3 h-3 bg-primary rounded-full"></span>
                                        )}
                                      </span>
                                      <span className="ml-2">
                                        {t("choose")}
                                      </span>
                                    </label>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="h-40 bg-[#f8f8f8] text-[#323232] rounded flex items-center justify-center col-span-2">
                      {t("noResult")}
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )
      ) : null}
    </>
  );
}

export default ParentCompanyDetails;
