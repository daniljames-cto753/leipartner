import React, {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import Input from "@/components/lei-modal-form/input";
import { LeiFormDto } from "@/components/lei-modal-form/index";
import { useTranslation } from "@/hooks/use-translation";
import { useOnClickOutside } from "usehooks-ts";
import { GleifApi } from "@/lib/api/gleif.api";
import axios from "axios";
import { RapidleiApi, SearchItemProps } from "@/lib/api/rapidlei.api";
import { useRouter } from "next/router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon } from "@radix-ui/react-icons";
import YesNoField from "./radio-buttons";
import Spinner from "../spinner";
import { useIsSearchable } from "@/hooks/use-is-searchable";

export interface Step2Props {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  formType: "search" | "manual";
  setFormType: Dispatch<SetStateAction<Step2Props["formType"]>>;
  setExistData: Dispatch<SetStateAction<any>>;
  setIsRenewDialogOpen: Dispatch<SetStateAction<boolean>>;
  errors: Record<string, string>;
}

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
  ng: "Nigeria (NG)",
  lv: "Latvia (LV)",
  lt: "Lithuania (LT)",
  mt: "Malta (MT)",
};

const Step2: FC<Step2Props> = ({
  data,
  setData,
  formType,
  setFormType,
  setExistData,
  setIsRenewDialogOpen,
  errors,
}) => {
  const [dummyData, setDummyData] = useState(data);
  const [loading, setLoading] = useState<boolean>(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const { locale } = useRouter();
  const [companies, setCompanies] = useState<SearchItemProps[]>([]);
  const [valueFromInput, setValueFromInput] = useState<boolean>(false);
  const [initialData, setInitialData] = useState<any>(null);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [showTable, setShowTable] = useState<boolean>(false);
  const [loadingIndex, setLoadingIndex] = useState<number>(-1);
  const [errorIndexes, setErrorIndexes] = useState<number[]>([]);
  const isSearchable = useIsSearchable(country);

  const tableRef = useRef<any>(null);
  const manualRef = useRef<any>(null);

  const handleSearch = (e: any) => {
    e.preventDefault();
    if ((data?.companyNameSearch?.trim() || "")?.length > 0) {
      setLoading(true);
      locale &&
        // GleifApi.globalCompanySearch(debounceValue, locale?.split("-")[1])
        RapidleiApi.postPreSubmission({
          keyword: data.companyNameSearch as string,
          legalJurisdiction: country,
        })
          .then((res) => {
            setData((prev) => ({ ...prev, searchId: res.data.searchId }));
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
    }
  };

  useOnClickOutside(boxRef, () => {
    setCompanies([]);
  });

  useEffect(() => {
    if (!!data) {
      setDummyData(data);
    }
  }, []);

  useEffect(() => {
    if (!!initialData) {
      GleifApi.getById(initialData.lei)
        .then((res) => res.data.data)
        .then((data) => {
          const { relationships, attributes } = data;
          let body = {
            name: initialData.name,
            leiNumber: initialData.lei,
            registrationNumber: attributes.registration.validatedAs,
            nextAllocationLevel: attributes.registration.nextRenewalDate,
            status: attributes.registration.status,
            country: attributes.entity.legalAddress.country,
            postalCode: attributes.entity.legalAddress.postalCode,
            city: attributes.entity.legalAddress.city,
            addressLine1: attributes.entity.legalAddress.addressLines.join(" "),
          };

          axios
            .get(relationships["lei-issuer"].links.related)
            .then(({ data }) => {
              if (
                data?.data?.attributes?.marketingName &&
                data.data.attributes.marketingName === "Ubisecure RapidLEI"
              ) {
                setExistData({
                  ...body,
                  formType: "renew",
                  leiIssuer: data.data.attributes,
                });
              } else {
                setExistData({
                  ...body,
                  formType: "transfer",
                  leiIssuer: data.data.attributes,
                });
              }
            });
        });
    }
  }, [initialData]);

  useEffect(() => {
    if (locale) {
      setCountry(locale.split("-")[1]);
      setData((prev) => ({ ...prev, country: locale.split("-")[1] }));
    }
  }, [locale]);

  useEffect(() => {
    if (formType === "search") {
      setShowTable(false);
      setCompanies([]);
    } else {
      manualRef?.current?.scrollIntoView({ behavior: "smooth" });
      setData((prev) => ({ ...prev, companyName: data.companyName }));
      setShowTable(false);
    }
  }, [formType]);

  useEffect(() => {
    setSelectedCompany("");
  }, [companies]);

  useEffect(() => {
    if (data.leiNumber.trim().length === 20) {
      const getDaysBetween = (date1: Date, date2: Date): number => {
        const oneDay = 24 * 60 * 60 * 1000;
        const diffInTime = date2.getTime() - date1.getTime();
        return Math.ceil(diffInTime / oneDay);
      };

      RapidleiApi.getIsRenewable(data.leiNumber).then((res): void => {
        if (!!res?.data?.referenceData) {
          const { referenceData } = res.data;

          if (
            referenceData.registrationStatus === "LAPSED" ||
            (referenceData.registrationStatus === "ISSUED" &&
              getDaysBetween(
                new Date(),
                new Date(referenceData.contractExpiryDate)
              ) < 60)
          ) {
            if (data.formType === "new") {
              setExistData({
                leiNumber: referenceData.leiNumber,
                name: referenceData.legalName,
                registrationNumber: referenceData.registrationAuthorityEntityId,
                nextAllocationLevel: referenceData.nextRenewalDate,
                status: referenceData.registrationStatus,
              });
              setIsRenewDialogOpen(true);
            } else {
              setData((prev) => ({
                ...prev,
                companyName: referenceData.legalName,
                companyId: referenceData.registrationAuthorityEntityId,
                entityType: referenceData.entityCategory,
              }));
            }
          } else {
            setData((prev) => ({
              ...prev,
              companyName: "",
              companyId: "",
              entityType: "",
            }));
          }
        } else {
          setData((prev) => ({
            ...prev,
            companyName: "",
            companyId: "",
            entityType: "",
          }));

          GleifApi.getById(data.leiNumber)
            .then((res) => res.data.data)
            .then((data) => {
              const { relationships, attributes } = data;
              let body = {
                name: attributes.entity.legalName.name,
                leiNumber: attributes.lei,
                registrationNumber: attributes.registration.validatedAs,
                nextAllocationLevel: attributes.registration.nextRenewalDate,
                status: attributes.registration.status,
                country: attributes.entity.legalAddress.country,
                postalCode: attributes.entity.legalAddress.postalCode,
                city: attributes.entity.legalAddress.city,
                addressLine1:
                  attributes.entity.legalAddress.addressLines.join(" "),
              };

              axios
                .get(relationships["lei-issuer"].links.related)
                .then(({ data }) => {
                  if (
                    data?.data?.attributes?.marketingName &&
                    data.data.attributes.marketingName === "Ubisecure RapidLEI"
                  ) {
                    setExistData({
                      ...body,
                      formType: "renew",
                      leiIssuer: data.data.attributes,
                    });
                  } else {
                    setExistData({
                      ...body,
                      formType: "transfer",
                      leiIssuer: data.data.attributes,
                    });
                  }
                });
            });
        }
      });
    }
  }, [data.leiNumber]);

  useEffect(() => {
    if (!isSearchable) {
      setFormType("manual");
    } else {
      setFormType("search");
    }
  }, [isSearchable]);

  useEffect(() => {
    setCompanies([]);
    setShowTable(false);
    setData((prev) => ({
      ...prev,
      companyNameSearch: "",
    }));
  }, [country]);

  return (
    <>
      <div
        ref={manualRef}
        className={
          "py-[60px] border-t border-t-[#D7D7D7] flex justify-between gap-10 max-mb:flex-col"
        }
      >
        <h3
          className={
            "text-dark text-[24px] font-medium min-w-max mb:min-w-[312px] mb:w-[312px]"
          }
        >
          {data.formType === "transfer" ? t("step1") : t("step2")}
        </h3>
        <div
          className={
            "w-full max-w-[885px]  flex flex-col sm:grid sm:grid-cols-2  gap-x-6 gap-y-7"
          }
        >
          {data.formType === "new" ? (
            formType === "search" ? (
              <>
                <h3
                  className={
                    "text-dark text-[24px] font-medium min-w-max mb:min-w-[312px] mb:w-[312px] col-span-2"
                  }
                >
                  {t("letsLocateTheDetails")}
                </h3>
                <p
                  className={"col-span-2 text-[#AAAAAA] font-medium my-[-18px]"}
                >
                  {t("enterLegalEntityName")}
                </p>

                <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-[23px]">
                  <Select
                    // @ts-ignore
                    value={countries[country]}
                    onValueChange={(value: string) => {
                      const selection = value.match(/\((.*?)\)/);
                      setCountry(selection ? selection[1].toLowerCase() : "gb");
                      setData((prev) => ({
                        ...prev,
                        country: selection ? selection[1].toLowerCase() : "gb",
                      }));
                    }}
                    // disabled
                  >
                    <SelectTrigger className="h-16 col-span-1">
                      <SelectValue placeholder={t("country")} />
                    </SelectTrigger>
                    <SelectContent side="bottom" className="z-[999] bg-white">
                      {Object.values(countries).map((pageSize) => (
                        <SelectItem key={pageSize} value={`${pageSize}`}>
                          {t(pageSize.split(" ").join(""))}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={data.entityType}
                    onValueChange={(value: string) => {
                      setData((prev) => ({ ...prev, entityType: value }));
                    }}
                  >
                    <SelectTrigger
                      className={`h-16 col-span-1 ${
                        errors.entityType
                          ? "!border-[#FF3F3F] !text-[#FF3F3F]"
                          : ""
                      }`}
                    >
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
                        error={errors.companyNameSearch}
                        value={data.companyNameSearch}
                        className="col-span-2"
                        onChange={(e) => {
                          setData((prevState) => ({
                            ...prevState,
                            companyNameSearch: e.target.value,
                          }));
                          setValueFromInput(true);
                        }}
                      />
                    </div>
                    <button
                      onClick={handleSearch}
                      disabled={loading || !data.companyNameSearch}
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
                      <p
                        className={
                          "col-span-2 text-[#AAAAAA] font-medium mt-[-18px]"
                        }
                      >
                        {t("successAllBeingWell")}
                      </p>
                      {companies?.length ? (
                        <div className="flex flex-col gap-6 col-span-2">
                          <div className="max-h-[400px] overflow-auto text-14 sm:text-16">
                            <table className="w-full text-left border-collapse border border-[#d9d9d9] col-span-2">
                              <thead className="bg-[#f8f8f8]">
                                <tr className="text-[#aaa] font-thin [&>th]:py-6 [&>th]:px-4">
                                  <th className=" border border-[#d9d9d9]">
                                    {t("search")}
                                  </th>
                                  <th className=" border border-[#d9d9d9] max-w-[10px]">
                                    {t("companyTitle")}
                                  </th>
                                  <th className=" border border-[#d9d9d9]">
                                    {t("companyNumber")}
                                  </th>
                                  <th className=" border border-[#d9d9d9]">
                                    {t("jurisdiction")}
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
                                              setLoadingIndex(index);
                                              GleifApi.search(
                                                company.companyName,
                                                company.legalJurisdiction
                                              )
                                                .then((res) => {
                                                  if (res?.data?.length > 0) {
                                                    setData((prev) => ({
                                                      ...prev,
                                                      leiNumber:
                                                        res?.data?.[0].lei,
                                                    }));
                                                  } else {
                                                    setSelectedCompany(
                                                      company.companyNumber
                                                    );
                                                    setData((prev) => ({
                                                      ...prev,
                                                      companyName:
                                                        company.companyName,
                                                      registrationNumber:
                                                        company.companyNumber,
                                                      companyId:
                                                        company.companyId,
                                                    }));
                                                  }
                                                  setLoadingIndex(-1);
                                                  setErrorIndexes((prev) =>
                                                    prev.filter(
                                                      (error) => error !== index
                                                    )
                                                  );
                                                })
                                                .catch((e) => {
                                                  setLoadingIndex(-1);
                                                  setErrorIndexes((prev) => [
                                                    ...prev,
                                                    index,
                                                  ]);
                                                });
                                            }}
                                            className="hidden"
                                          />
                                          {loadingIndex === index ? (
                                            <Spinner size={20} />
                                          ) : (
                                            <span
                                              className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${
                                                errors.companyNumber ||
                                                errorIndexes.includes(index)
                                                  ? "border-red-600"
                                                  : selectedCompany ===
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
                                          )}
                                          <span className="ml-2">
                                            {t("choose")}
                                          </span>
                                        </label>
                                      </div>
                                    </td>
                                    <td className="p-4 border border-[#d9d9d9]">
                                      {company.companyName}
                                    </td>
                                    <td className="p-4 border border-[#d9d9d9]">
                                      {company.companyNumber}
                                    </td>
                                    <td className="p-4 border border-[#d9d9d9]">
                                      {company.legalJurisdiction.toUpperCase()}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-2 sm:col-span-1">
                              <Input
                                placeholder={t(
                                  "formRepresentativeForNameLabel"
                                )}
                                value={data.firstName}
                                error={errors.firstName}
                                onChange={(e) =>
                                  setData((prevState) => ({
                                    ...prevState,
                                    firstName: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div className="col-span-2 sm:col-span-1">
                              <Input
                                placeholder={t(
                                  "formRepresentativeForSurnameLabel"
                                )}
                                value={data.lastName}
                                error={errors.lastName}
                                onChange={(e) =>
                                  setData((prevState) => ({
                                    ...prevState,
                                    lastName: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div className="col-span-2">
                              <Input
                                placeholder={t("formEmailLabel")}
                                value={data.email}
                                error={errors.email}
                                onChange={(e) =>
                                  setData((prevState) => ({
                                    ...prevState,
                                    email: e.target.value,
                                  }))
                                }
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="h-40 bg-[#f8f8f8] text-[#323232] rounded flex items-center justify-center col-span-2">
                          {t("noResult")}
                        </div>
                      )}

                      <p className={"col-span-2 text-[#AAAAAA] font-medium "}>
                        {t("notTheResultsYouExpected")}{" "}
                        <button
                          onClick={() => {
                            setFormType("manual");
                          }}
                          className="p-0 bg-transparent text-primary"
                        >
                          {t("click_here")}
                        </button>{" "}
                        {t("manuallyAddDetails")}
                      </p>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <Select
                  value={data.entityType}
                  onValueChange={(value: string) => {
                    setData((prev) => ({ ...prev, entityType: value }));
                  }}
                >
                  <SelectTrigger
                    className={`h-16 col-span-2 ${
                      errors.entityType
                        ? "!border-[#FF3F3F] !text-[#FF3F3F]"
                        : ""
                    }`}
                  >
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
                <div className={"relative"} ref={boxRef}>
                  <Input
                    placeholder={t("formCompanyNameLabel")}
                    loading={loading}
                    error={errors.companyName}
                    value={data.companyName}
                    // disabled={loading}
                    onChange={(e) => {
                      setData((prevState) => ({
                        ...prevState,
                        companyName: e.target.value,
                      }));
                      setValueFromInput(true);
                    }}
                  />
                </div>

                <Input
                  placeholder={t("formRegistrationNumberLabel") + "*"}
                  value={data.registrationNumber}
                  error={errors.registrationNumber}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      registrationNumber: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formRepresentativeForNameLabel")}
                  value={data.firstName}
                  error={errors.firstName}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      firstName: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formRepresentativeForSurnameLabel")}
                  value={data.lastName}
                  error={errors.lastName}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      lastName: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formEmailLabel")}
                  value={data.email}
                  error={errors.email}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      email: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formPhoneLabel")}
                  value={data.phone}
                  error={errors.phone}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      phone: e.target.value,
                    }))
                  }
                />

                <>
                  {" "}
                  <Input
                    placeholder={t("formAddressLabel")}
                    className={"col-span-2"}
                    value={data.addressLine1}
                    error={errors.addressLine1}
                    onChange={(e) =>
                      setData((prevState) => ({
                        ...prevState,
                        addressLine1: e.target.value,
                      }))
                    }
                  />{" "}
                  <Input
                    placeholder={t("formCityMunicipalityLabel")}
                    className={"col-span-2"}
                    value={data.city}
                    error={errors.city}
                    onChange={(e) =>
                      setData((prevState) => ({
                        ...prevState,
                        city: e.target.value,
                      }))
                    }
                  />
                  <Input
                    placeholder={t("formCountryLabel")}
                    value={data.country}
                    error={errors.country}
                    onChange={(e) =>
                      setData((prevState) => ({
                        ...prevState,
                        country: e.target.value,
                      }))
                    }
                  />
                  <Input
                    placeholder={t("formZipLabel")}
                    value={data.postalCode}
                    error={errors.postalCode}
                    onChange={(e) =>
                      setData((prevState) => ({
                        ...prevState,
                        postalCode: e.target.value,
                      }))
                    }
                  />
                  <button
                    onClick={() => {
                      setFormType("search");
                    }}
                    className="bg-dark text-white text-20 w-full h-[64px] rounded-[12px] col-span-2"
                  >
                    <div className="flex gap-1/2 items-center justify-center">
                      <ChevronLeftIcon className="h-5 w-5" />
                      <span>{t("backToSearch")}</span>
                    </div>
                  </button>
                </>
              </>
            )
          ) : null}
          {data.formType === "renew" ? (
            <div className="flex flex-col gap-4 col-span-2">
              <Input
                placeholder="Lei number*"
                value={data.leiNumber}
                error={errors.leiNumber}
                showErrorMessage
                onChange={(e) => {
                  setData((prev) => ({ ...prev, leiNumber: e.target.value }));
                }}
              />
              <YesNoField
                label={t("isYourAuthorityPersonSame") + "*"}
                value={data.isLevel1DataSame as null | boolean}
                onChange={(value) => {
                  setData((prev) => ({ ...prev, isLevel1DataSame: value }));
                }}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  placeholder={t("formRepresentativeForNameLabel")}
                  value={data.firstName}
                  error={errors.firstName}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      firstName: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formRepresentativeForSurnameLabel")}
                  value={data.lastName}
                  error={errors.lastName}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      lastName: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="col-span-2">
                <Input
                  placeholder={t("formEmailLabel")}
                  value={data.email}
                  error={errors.email}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      email: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
          ) : (
            <div></div>
          )}

          {data.formType === "transfer" ||
          data.formType === "transferAndRenew" ? (
            <div className="flex flex-col gap-4 col-span-2">
              <Input
                placeholder="Lei number*"
                value={data.leiNumber}
                disabled
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  placeholder={t("companyNumber")}
                  value={data.registrationNumber as string}
                  disabled
                />
                <Input
                  placeholder="Company name"
                  value={data.companyName}
                  disabled
                />
              </div>
              {/* <Input
                placeholder={t("formAddressLabel")}
                className={"col-span-2"}
                value={data.addressLine1}
                error={errors.addressLine1}
                onChange={(e) =>
                  setData((prevState) => ({
                    ...prevState,
                    addressLine1: e.target.value,
                  }))
                }
              /> */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  placeholder={t("formRepresentativeForNameLabel")}
                  value={data.firstName}
                  error={errors.firstName}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      firstName: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formRepresentativeForSurnameLabel")}
                  value={data.lastName}
                  error={errors.lastName}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      lastName: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  placeholder={t("formEmailLabel")}
                  value={data.email}
                  error={errors.email}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      email: e.target.value,
                    }))
                  }
                />
                <Input
                  placeholder={t("formPhoneLabel")}
                  value={data.phone}
                  error={errors.phone}
                  onChange={(e) =>
                    setData((prevState) => ({
                      ...prevState,
                      phone: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default Step2;
