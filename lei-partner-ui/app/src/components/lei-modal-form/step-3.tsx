import React, { Dispatch, FC, SetStateAction, useState } from "react";
import SwitchField from "@/components/lei-modal-form/switch-field";
import Input from "@/components/lei-modal-form/input";
import { LeiFormDto } from "@/components/lei-modal-form/index";
import { useTranslation } from "@/hooks/use-translation";
import YesNoField from "./radio-buttons";
import { isBoolean, isBooleanAndTrue } from "@/lib/utils";

export interface Step3Props {
  data: LeiFormDto;
  setData: Dispatch<SetStateAction<LeiFormDto>>;
  errors: Record<string, string>;
  setPotentialErrors: Dispatch<SetStateAction<string[]>>;
}

const Step3: FC<Step3Props> = ({
  data,
  setData,
  setPotentialErrors,
  errors,
}) => {
  const { t } = useTranslation();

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
        {data.formType === "transfer" ? t("step2") : t("step3")}
      </h3>
      <div
        className={
          "w-full max-w-[885px]  gap-x-6 gap-y-7 flex flex-col sm:grid sm:grid-cols-2"
        }
      >
        <YesNoField
          label={t(
            "headOfficeAddressTheSameAsTheRegisteredAddressOfTheCompanyLabel"
          ) + "*"}
          value={
            data.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany
          }
          onChange={(value) => {
            if (typeof value === "boolean") {
              setData((prevState) => ({
                ...prevState,
                isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany:
                  value,
              }));
              setPotentialErrors((prev) =>
                prev.filter(
                  (error) =>
                    error !==
                    "isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany"
                )
              );
            }
          }}
          error={
            errors.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany
          }
          className={"col-span-2"}
        />
        {isBoolean(
          data.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany
        ) &&
          !data.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany && (
            <>
              <Input
                placeholder={t("formHeadOfficeAddressLabel")}
                className={"col-span-2"}
                onChange={(e) => {
                  setData((prevState) => ({
                    ...prevState,
                    addressLine1: e.target.value,
                  }));
                }}
              />
              <Input
                onChange={(e) => {
                  setData((prevState) => ({
                    ...prevState,
                    city: e.target.value,
                  }));
                }}
                placeholder={t("formCityLabel")}
                error={errors.city}
                required
              />
              <Input
                onChange={(e) => {
                  setData((prevState) => ({
                    ...prevState,
                    postalCode: e.target.value,
                  }));
                }}
                placeholder={t("formPostcodeLabel")}
              />
            </>
          )}
        <YesNoField
          label={t("companyControlledOnlyByPrivateIndividualsLabel") + "*"}
          value={data.isCompanyControlledOnlyByPrivateIndividuals}
          onChange={(value) => {
            if (typeof value === "boolean") {
              if (value) {
                setData((prevState) => ({
                  ...prevState,
                  isCompanyControlledOnlyByPrivateIndividuals: value,
                  isCompanyOwnedByAnotherCompany: null,
                  doesTheParentConsolidateTheResultsInTheAnnualReport: null,
                  isTheParentCompanyUltimateConsolidationParent: null,
                }));
              } else {
                setData((prevState) => ({
                  ...prevState,
                  isCompanyControlledOnlyByPrivateIndividuals: value,
                }));
              }
              const tempErrors = value
                ? []
                : ["isCompanyOwnedByAnotherCompany"];
              setPotentialErrors((prev) => [
                ...prev.filter(
                  (error) =>
                    error !== "isCompanyControlledOnlyByPrivateIndividuals"
                ),
                ...tempErrors,
              ]);
            }
          }}
          error={errors.isCompanyControlledOnlyByPrivateIndividuals}
          className={"col-span-2"}
        />
        {typeof data.isCompanyControlledOnlyByPrivateIndividuals ===
          "boolean" &&
          !data.isCompanyControlledOnlyByPrivateIndividuals && (
            <>
              <YesNoField
                label={t("companyOwnedByAnotherCompanyLabel") + "*"}
                value={data.isCompanyOwnedByAnotherCompany}
                onChange={(value) => {
                  if (typeof value === "boolean") {
                    if (value) {
                      setData((prevState) => ({
                        ...prevState,
                        isCompanyOwnedByAnotherCompany: value,
                        // doesTheParentConsolidateTheResultsInTheAnnualReport:
                        //   false,
                      }));
                    } else {
                      setData((prevState) => ({
                        ...prevState,
                        isCompanyOwnedByAnotherCompany: value,
                        doesTheParentConsolidateTheResultsInTheAnnualReport:
                          null,
                        isTheParentCompanyUltimateConsolidationParent: null,
                      }));
                    }
                    setPotentialErrors((prev) => [
                      ...prev.filter(
                        (error) => error !== "isCompanyOwnedByAnotherCompany"
                      ),
                      "doesTheParentConsolidateTheResultsInTheAnnualReport",
                    ]);
                  }
                }}
                error={errors.isCompanyOwnedByAnotherCompany}
                className={"col-span-2"}
              />

              {isBooleanAndTrue(data.isCompanyOwnedByAnotherCompany) && (
                <>
                  <YesNoField
                    label={
                      t(
                        "formDoesTheParentConsolidateTheResultsInTheAnnualReportLabel"
                      ) + "*"
                    }
                    value={
                      data.doesTheParentConsolidateTheResultsInTheAnnualReport
                    }
                    onChange={(value) => {
                      if (typeof value === "boolean") {
                        const parent = value ? { directCompany: {} } : {};
                        const { directCompany, ...exceptParent } = data;
                        if (value) {
                          setData({
                            ...exceptParent,
                            doesTheParentConsolidateTheResultsInTheAnnualReport:
                              value,
                            isLevel2DataAvailable: value,
                            ...parent,
                          });
                        } else {
                          setData({
                            ...exceptParent,
                            doesTheParentConsolidateTheResultsInTheAnnualReport:
                              value,
                            isLevel2DataAvailable: value,
                            isTheParentCompanyUltimateConsolidationParent: null,
                          });
                        }

                        setPotentialErrors((prev) => [
                          ...prev.filter(
                            (error) =>
                              error !==
                              "doesTheParentConsolidateTheResultsInTheAnnualReport"
                          ),
                          "isTheParentCompanyUltimateConsolidationParent",
                        ]);
                      }
                    }}
                    error={
                      errors.doesTheParentConsolidateTheResultsInTheAnnualReport
                    }
                    className={"col-span-2"}
                  />{" "}
                  {data.doesTheParentConsolidateTheResultsInTheAnnualReport && (
                    <YesNoField
                      label={t("isParentUltimate")}
                      value={data.isTheParentCompanyUltimateConsolidationParent}
                      onChange={(value) => {
                        if (typeof value === "boolean") {
                          const ultimate = !value
                            ? { ultimateCompany: {} }
                            : {};
                          const { ultimateCompany, ...exceptUltimate } = data;
                          setData({
                            ...exceptUltimate,
                            isTheParentCompanyUltimateConsolidationParent:
                              value,
                            ...ultimate,
                          });

                          setPotentialErrors((prev) => [
                            ...prev.filter(
                              (error) =>
                                error !==
                                "isTheParentCompanyUltimateConsolidationParent"
                            ),
                          ]);
                        }
                      }}
                      error={
                        errors.isTheParentCompanyUltimateConsolidationParent
                      }
                      className={"col-span-2"}
                    />
                  )}
                </>
              )}
            </>
          )}{" "}
      </div>
    </div>
  );
};

export default Step3;
