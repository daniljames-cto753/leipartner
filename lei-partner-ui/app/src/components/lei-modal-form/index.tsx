import React, { FC, useEffect, useRef, useState } from "react";
import { useLockedBody } from "usehooks-ts";
import { Icons } from "@/components/icons";
import Step1 from "@/components/lei-modal-form/step-1";
import Step2 from "@/components/lei-modal-form/step-2";
import Step3 from "@/components/lei-modal-form/step-3";
import ParentCompanyDetails from "@/components/lei-modal-form/parent-company-details";
import CheckDatas from "@/components/lei-modal-form/check-datas";
import PaymentMethod from "@/components/lei-modal-form/payment-method";
import { CategoryItemProps, CategoryProps } from "@/lib/api/category.api";
import { useTranslation } from "@/hooks/use-translation";
import { LeiFormProps } from "@/types";
import { LeiApi } from "@/lib/api/lei.api";
import { useRouter } from "next/router";
import { z } from "zod";
import Dialog from "../ui/dialog";
import Button from "../ui/button";
import { useEscClick } from "@/hooks/use-esc-click";
import Input from "./input";
import SignaturePad from "react-signature-canvas";
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
import TransferAgreement from "./transfer-agreement";
import { GleifApi } from "@/lib/api/gleif.api";
import axios from "axios";
import InternalTransferAgreement from "./internal-transfer-agreement";
import { useLanguages } from "@/hooks/use-languages";
import { hashEmailSHA256, isBoolean, isBooleanAndTrue } from "@/lib/utils";
import { getReferral } from "@/lib/referral";

export const getDaysBetween = (date1: Date, date2: Date): number => {
  const oneDay = 24 * 60 * 60 * 1000;
  const diffInTime = date2.getTime() - date1.getTime();
  return Math.ceil(diffInTime / oneDay);
};

function getBase64(file: File) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

export interface LeiModalFormProps {
  packages: CategoryProps | null;
  categories: CategoryProps[] | null;
  selectedCategoryItem: CategoryItemProps | null;
  close(): void;
  leiFormData: LeiFormProps;
  formType: "new" | "renew" | "transfer";
}

export type LeiFormDto = {
  formType: "new" | "renew" | "transfer" | "transferAndRenew" | null;
  companyNameSearch?: string;
  directCompanySecondLevel: boolean | null;
  ultimateCompanySecondLevel: boolean | null;
  selectedCategoryItem: CategoryItemProps | null;
  isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany: boolean | null;
  isCompanyControlledOnlyByPrivateIndividuals: boolean | null;
  isCompanyOwnedByAnotherCompany: boolean | null;
  doesTheParentConsolidateTheResultsInTheAnnualReport: boolean | null;
  isTheParentCompanyUltimateConsolidationParent: boolean | null;

  phone: string;
  email: string;
  companyName: string;
  registrationNumber: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  city: string;
  country: string;
  postalCode: string;
  searchId: string;
  companyId: string | null;
  legalJurisdiction: string;
  agreement: boolean;
  fastTrack: boolean;
  autoRenew?: boolean;
  paymentMethod: "banklink" | "creditcard" | "invoice";
  banklink: string | null;
  leiNumber: string;
  locale: string | null;
  isLevel1DataSame?: boolean | null;
  isLevel2DataAvailable: boolean;
  entityType: string;
  vat: number;
  // headOficeAddress: {
  //   address: string;
  //   city: string;
  //   postcode: string;
  // };
  directCompany?: {
    // parentCompanyName: string;
    // companyNumber:string,
    //
    // entityAddress: string;
    //
    // registrationCode: string;
    // addressOfUltimateParentCompany: string;
  };
  ultimateCompany?: {};
};

const directCompanySchema = z
  .object({
    type: z.enum(["lei", "name"]).optional(),
    companyName: z.string().optional(),
    companyNumber: z.string().optional(),
    jurisdiction: z.string().optional(),
    accountingPeriods: z
      .array(
        z.object({
          startDate: z.string().min(1, "Start date is required"),
          endDate: z.string().min(1, "End date is required"),
        })
      )
      .optional(),
    relationshipPeriods: z
      .array(
        z.object({
          startDate: z.string().min(1, "Start date is required"),
        })
      )
      .optional(),
    validityPeriods: z.array(z.any()).optional(),
    accountingStandard: z.string().optional(),
    validationReference: z.string().optional(),
    directParentLEI: z.string().optional(),
    ownership: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === "name") {
      if (!data.companyName) {
        ctx.addIssue({
          code: "custom",
          path: ["companyName"],
          message: "Company name is required for type 'name'.",
        });
      }
      if (!data.companyNumber) {
        ctx.addIssue({
          code: "custom",
          path: ["companyNumber"],
          message: "Company number is required for type 'name'.",
        });
      }
      if (!data.jurisdiction) {
        ctx.addIssue({
          code: "custom",
          path: ["jurisdiction"],
          message: "Jurisdiction is required for type 'name'.",
        });
      }
    }

    if (data.type === "lei") {
      if (!data.accountingPeriods || data.accountingPeriods.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["accountingPeriods"],
          message: "At least one accounting period is required for type 'lei'.",
        });
      }
      if (!data.relationshipPeriods || data.relationshipPeriods.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["relationshipPeriods"],
          message:
            "At least one relationship period is required for type 'lei'.",
        });
      }
      if (!data.accountingStandard) {
        ctx.addIssue({
          code: "custom",
          path: ["accountingStandard"],
          message: "Accounting standard is required for type 'lei'.",
        });
      }
      if (!data.validationReference) {
        ctx.addIssue({
          code: "custom",
          path: ["validationReference"],
          message: "Validation reference is required for type 'lei'.",
        });
      }
      if (!data.directParentLEI) {
        ctx.addIssue({
          code: "custom",
          path: ["directParentLEI"],
          message: "Direct parent LEI is required for type 'lei'.",
        });
      }
      if (!data.ownership) {
        ctx.addIssue({
          code: "custom",
          path: ["ownership"],
          message: "Ownership is required for type 'lei'.",
        });
      }
    }
  });

const transferSchema = z
  .object({
    leiNumber: z.string(),
    agreement: z.literal(true, {
      message: "agreementMustBeTrue",
    }),
    email: z.string().email().min(1),
    phone: z.string().min(1),
    firstName: z.string().min(1).optional(),
    lastName: z.string().min(1).optional(),
    companyName: z.string().optional(),
    registrationNumber: z.string().optional(),
    isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany: z.boolean(),
    isCompanyControlledOnlyByPrivateIndividuals: z.boolean(),
    isCompanyOwnedByAnotherCompany: z.boolean().nullable().optional(),
    doesTheParentConsolidateTheResultsInTheAnnualReport: z
      .boolean()
      .nullable()
      .optional(),
    isTheParentCompanyUltimateConsolidationParent: z
      .boolean()
      .nullable()
      .optional(),
    directCompanySecondLevel: z.boolean().nullable().optional(),
    directCompany: directCompanySchema.optional(),
    ultimateCompany: directCompanySchema.optional(),
    city: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (
      !data.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany &&
      !data.city
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["city"],
        message: "City is required",
      });
    }
    if (
      isBoolean(data.isCompanyControlledOnlyByPrivateIndividuals) &&
      !data.isCompanyControlledOnlyByPrivateIndividuals &&
      !isBoolean(data.isCompanyOwnedByAnotherCompany)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["isCompanyOwnedByAnotherCompany"],
        message: "isCompanyOwnedByAnotherCompany is required",
      });
    }
    if (
      isBoolean(data.isCompanyOwnedByAnotherCompany) &&
      data.isCompanyOwnedByAnotherCompany
    ) {
      if (
        !isBoolean(data.doesTheParentConsolidateTheResultsInTheAnnualReport)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["doesTheParentConsolidateTheResultsInTheAnnualReport"],
          message:
            "doesTheParentConsolidateTheResultsInTheAnnualReport is required",
        });
      } else if (
        data.doesTheParentConsolidateTheResultsInTheAnnualReport &&
        !isBoolean(data.directCompanySecondLevel)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["directCompanySecondLevel"],
          message: "directCompanySecondLevel is required",
        });
      } else {
        if (data.directCompany) {
          const {
            type,
            companyName,
            companyNumber,
            jurisdiction,
            accountingPeriods,
            relationshipPeriods,
            accountingStandard,
            validationReference,
            directParentLEI,
            ownership,
          } = data.directCompany;

          // Validation for type "name"
          if (type === "name") {
            if (!companyName) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "companyName"],
                message: "Company name is required for type 'name'.",
              });
            }
            if (!companyNumber) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "companyNumber"],
                message: "Company number is required for type 'name'.",
              });
            }
            if (!jurisdiction) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "jurisdiction"],
                message: "Jurisdiction is required for type 'name'.",
              });
            }
          }

          // Validation for type "lei"
          else if (type === "lei") {
            if (!accountingPeriods || accountingPeriods.length === 0) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "accountingPeriods"],
                message:
                  "At least one accounting period is required for type 'lei'.",
              });
            }
            if (!relationshipPeriods || relationshipPeriods.length === 0) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "relationshipPeriods"],
                message:
                  "At least one relationship period is required for type 'lei'.",
              });
            }
            if (!accountingStandard) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "accountingStandard"],
                message: "Accounting standard is required for type 'lei'.",
              });
            }
            if (!validationReference) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "validationReference"],
                message: "Validation reference is required for type 'lei'.",
              });
            }
            if (!directParentLEI) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "directParentLEI"],
                message: "Direct parent LEI is required for type 'lei'.",
              });
            }
            if (!ownership) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "ownership"],
                message: "Ownership is required for type 'lei'.",
              });
            }
          } else {
            ctx.addIssue({
              code: "custom",
              path: ["directCompany", "type"],
              message: "type is required",
            });
          }
        }
      }
    }
    if (
      isBoolean(data.doesTheParentConsolidateTheResultsInTheAnnualReport) &&
      data.doesTheParentConsolidateTheResultsInTheAnnualReport &&
      !isBoolean(data.isTheParentCompanyUltimateConsolidationParent)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["isTheParentCompanyUltimateConsolidationParent"],
        message: "isTheParentCompanyUltimateConsolidationParent is required",
      });
    }
  });

const transferAndRenewSchema = z.union([
  transferSchema,
  z.object({ isLevel1DataSame: z.boolean() }),
]);

const renewSchema = z
  .object({
    leiNumber: z.string(),
    isLevel1DataSame: z.boolean(),

    agreement: z.literal(true, {
      message: "agreementMustBeTrue",
    }),
    email: z.string().email().min(1),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    companyName: z.string().optional(),
    companyId: z.string().optional(),
    isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany: z.boolean(),
    isCompanyControlledOnlyByPrivateIndividuals: z.boolean(),
    isCompanyOwnedByAnotherCompany: z.boolean().nullable().optional(),
    doesTheParentConsolidateTheResultsInTheAnnualReport: z
      .boolean()
      .nullable()
      .optional(),
    isTheParentCompanyUltimateConsolidationParent: z
      .boolean()
      .nullable()
      .optional(),
    directCompanySecondLevel: z.boolean().nullable().optional(),
    directCompany: directCompanySchema.optional(),
    ultimateCompany: directCompanySchema.optional(),
    city: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.companyName?.length === 0 || data.companyId?.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["leiNumber"],
        message: "This lei number is not renewable",
      });
    }

    if (
      !data.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany &&
      !data.city
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["city"],
        message: "City is required",
      });
    }
    if (
      isBoolean(data.isCompanyControlledOnlyByPrivateIndividuals) &&
      !data.isCompanyControlledOnlyByPrivateIndividuals &&
      !isBoolean(data.isCompanyOwnedByAnotherCompany)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["isCompanyOwnedByAnotherCompany"],
        message: "isCompanyOwnedByAnotherCompany is required",
      });
    }
    if (
      isBoolean(data.isCompanyOwnedByAnotherCompany) &&
      data.isCompanyOwnedByAnotherCompany
    ) {
      if (
        !isBoolean(data.doesTheParentConsolidateTheResultsInTheAnnualReport)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["doesTheParentConsolidateTheResultsInTheAnnualReport"],
          message:
            "doesTheParentConsolidateTheResultsInTheAnnualReport is required",
        });
      } else if (
        data.doesTheParentConsolidateTheResultsInTheAnnualReport &&
        !isBoolean(data.directCompanySecondLevel)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["directCompanySecondLevel"],
          message: "directCompanySecondLevel is required",
        });
      } else {
        if (data.directCompany) {
          const {
            type,
            companyName,
            companyNumber,
            jurisdiction,
            accountingPeriods,
            relationshipPeriods,
            accountingStandard,
            validationReference,
            directParentLEI,
            ownership,
          } = data.directCompany;

          // Validation for type "name"
          if (type === "name") {
            if (!companyName) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "companyName"],
                message: "Company name is required for type 'name'.",
              });
            }
            if (!companyNumber) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "companyNumber"],
                message: "Company number is required for type 'name'.",
              });
            }
            if (!jurisdiction) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "jurisdiction"],
                message: "Jurisdiction is required for type 'name'.",
              });
            }
          }

          // Validation for type "lei"
          else if (type === "lei") {
            if (!accountingPeriods || accountingPeriods.length === 0) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "accountingPeriods"],
                message:
                  "At least one accounting period is required for type 'lei'.",
              });
            }
            if (!relationshipPeriods || relationshipPeriods.length === 0) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "relationshipPeriods"],
                message:
                  "At least one relationship period is required for type 'lei'.",
              });
            }
            if (!accountingStandard) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "accountingStandard"],
                message: "Accounting standard is required for type 'lei'.",
              });
            }
            if (!validationReference) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "validationReference"],
                message: "Validation reference is required for type 'lei'.",
              });
            }
            if (!directParentLEI) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "directParentLEI"],
                message: "Direct parent LEI is required for type 'lei'.",
              });
            }
            if (!ownership) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "ownership"],
                message: "Ownership is required for type 'lei'.",
              });
            }
          } else {
            ctx.addIssue({
              code: "custom",
              path: ["directCompany", "type"],
              message: "type is required",
            });
          }
        }
      }
    }
    if (
      isBoolean(data.doesTheParentConsolidateTheResultsInTheAnnualReport) &&
      data.doesTheParentConsolidateTheResultsInTheAnnualReport &&
      !isBoolean(data.isTheParentCompanyUltimateConsolidationParent)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["isTheParentCompanyUltimateConsolidationParent"],
        message: "isTheParentCompanyUltimateConsolidationParent is required",
      });
    }
  });

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  companyName: z.string().min(1),
  registrationNumber: z.string().min(1),
  email: z.string().email().min(1),
  phone: z.string().min(1),
  addressLine1: z.string().min(1),
  city: z.string().min(1),
  country: z.string().min(1),
  postalCode: z.string().min(1),
  agreement: z.literal(true, {
    message: "agreementMustBeTrue",
  }),
});

const searchSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    companyName: z.string().min(1),
    companyNameSearch: z.string().min(1),
    registrationNumber: z.string().min(1),
    country: z.string().min(1),
    email: z.string().email().min(1),
    agreement: z.literal(true, {
      message: "agreementMustBeTrue",
    }),
    entityType: z.string().min(1),
    isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany: z.boolean(),
    isCompanyControlledOnlyByPrivateIndividuals: z.boolean(),
    isCompanyOwnedByAnotherCompany: z.boolean().nullable().optional(),
    doesTheParentConsolidateTheResultsInTheAnnualReport: z
      .boolean()
      .nullable()
      .optional(),
    isTheParentCompanyUltimateConsolidationParent: z
      .boolean()
      .nullable()
      .optional(),
    directCompanySecondLevel: z.boolean().nullable().optional(),
    directCompany: directCompanySchema.optional(),
    ultimateCompany: directCompanySchema.optional(),
    city: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (
      !data.isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany &&
      !data.city
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["city"],
        message: "City is required",
      });
    }
    if (
      isBoolean(data.isCompanyControlledOnlyByPrivateIndividuals) &&
      !data.isCompanyControlledOnlyByPrivateIndividuals &&
      !isBoolean(data.isCompanyOwnedByAnotherCompany)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["isCompanyOwnedByAnotherCompany"],
        message: "isCompanyOwnedByAnotherCompany is required",
      });
    }
    if (
      isBoolean(data.isCompanyOwnedByAnotherCompany) &&
      data.isCompanyOwnedByAnotherCompany
    ) {
      if (
        !isBoolean(data.doesTheParentConsolidateTheResultsInTheAnnualReport)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["doesTheParentConsolidateTheResultsInTheAnnualReport"],
          message:
            "doesTheParentConsolidateTheResultsInTheAnnualReport is required",
        });
      } else if (
        data.doesTheParentConsolidateTheResultsInTheAnnualReport &&
        !isBoolean(data.directCompanySecondLevel)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["directCompanySecondLevel"],
          message: "directCompanySecondLevel is required",
        });
      } else {
        if (
          isBoolean(data.directCompanySecondLevel) &&
          data.directCompanySecondLevel &&
          data.directCompany
        ) {
          const {
            type,
            companyName,
            companyNumber,
            jurisdiction,
            accountingPeriods,
            relationshipPeriods,
            accountingStandard,
            validationReference,
            directParentLEI,
            ownership,
          } = data.directCompany;

          // Validation for type "name"
          if (type === "name") {
            if (!companyName) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "companyName"],
                message: "Company name is required for type 'name'.",
              });
            }
            if (!companyNumber) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "companyNumber"],
                message: "Company number is required for type 'name'.",
              });
            }
            if (!jurisdiction) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "jurisdiction"],
                message: "Jurisdiction is required for type 'name'.",
              });
            }
          }

          // Validation for type "lei"
          else if (type === "lei") {
            if (!accountingPeriods || accountingPeriods.length === 0) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "accountingPeriods"],
                message:
                  "At least one accounting period is required for type 'lei'.",
              });
            }
            if (!relationshipPeriods || relationshipPeriods.length === 0) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "relationshipPeriods"],
                message:
                  "At least one relationship period is required for type 'lei'.",
              });
            }
            if (!accountingStandard) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "accountingStandard"],
                message: "Accounting standard is required for type 'lei'.",
              });
            }
            if (!validationReference) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "validationReference"],
                message: "Validation reference is required for type 'lei'.",
              });
            }
            if (!directParentLEI) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "directParentLEI"],
                message: "Direct parent LEI is required for type 'lei'.",
              });
            }
            if (!ownership) {
              ctx.addIssue({
                code: "custom",
                path: ["directCompany", "ownership"],
                message: "Ownership is required for type 'lei'.",
              });
            }
          } else {
            ctx.addIssue({
              code: "custom",
              path: ["directCompany", "type"],
              message: "type is required",
            });
          }
        }
      }
    }
    if (
      isBoolean(data.doesTheParentConsolidateTheResultsInTheAnnualReport) &&
      data.doesTheParentConsolidateTheResultsInTheAnnualReport &&
      !isBoolean(data.isTheParentCompanyUltimateConsolidationParent)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["isTheParentCompanyUltimateConsolidationParent"],
        message: "isTheParentCompanyUltimateConsolidationParent is required",
      });
    }
  });

const LeiModalForm: FC<LeiModalFormProps> = ({
  packages,
  categories,
  selectedCategoryItem,
  close,
  leiFormData,
  formType,
}) => {
  const { selectedLanguage, selectedCountry } = useLanguages();
  const dummyLeiForm: LeiFormDto = {
    formType: null,
    directCompanySecondLevel: null,
    ultimateCompanySecondLevel: null,
    selectedCategoryItem: selectedCategoryItem,
    isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany: null,
    isCompanyControlledOnlyByPrivateIndividuals: null,
    isCompanyOwnedByAnotherCompany: null,
    doesTheParentConsolidateTheResultsInTheAnnualReport: null,
    isTheParentCompanyUltimateConsolidationParent: null,
    searchId: "",
    companyId: null,
    legalJurisdiction: "EE",
    leiNumber: "",
    phone: "",
    email: "",
    companyName: "",
    registrationNumber: "",
    firstName: "",
    lastName: "",
    addressLine1: "",
    city: "",
    country: "",
    postalCode: "",
    paymentMethod: "banklink",
    fastTrack: false,
    autoRenew: false,
    locale: selectedLanguage?.toLowerCase() as string,
    banklink: null,
    agreement: false,
    isLevel2DataAvailable: false,
    isLevel1DataSame: null,
    entityType: "",
    vat: 24,
    // directCompany: {},
    // ultimateCompany: {},
  };
  const ipnutRef = useRef<any>(null);
  const sigRef = useRef<any>(null);
  const [signature, setSignature] = useState("");
  const [uploadedPdf, setUploadedPdf] = useState<File | null>(null);
  const [agreement, setAgreement] = useState<File | null>(null);
  const [isRenewDIalogOpen, setIsRenewDialogOpen] = useState<boolean>(false);
  const [isTransferDialogOpen, setIsTransferDialogOpen] =
    useState<boolean>(false);
  const [step, setStep] = useState(1);
  const [existData, setExistData] = useState<any>(null);
  const [errors, setErrors] = useState<Record<string, any>>({});
  const [data, setData] = useState<LeiFormDto>(dummyLeiForm);
  const { t } = useTranslation();
  useLockedBody(true, "root");
  const { push } = useRouter();
  const [triedToCompleteForm, setTriedToCompleteForm] =
    useState<boolean>(false);
  const [isInternalTransfer, setIsInternalTransfer] = useState<boolean>(false);
  const [step2FormType, setStep2FormType] = useState<"search" | "manual">(
    "search"
  );

  const [potentialErrors, setPotentialErrors] = useState<string[]>([
    "isHeadOfficeAddressTheSameAsTheRegisteredAddressOfTheCompany",
    "isCompanyControlledOnlyByPrivateIndividuals",
  ]);

  const postDataLayer = async (data: any, type: string) => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      const dataLayer = (window as any).dataLayer;

      const hash_email = await hashEmailSHA256(data.email);

      dataLayer.push({ ecommerce: null });

      dataLayer.push({
        event: type,
        ecommerce: { ...data, hash_email },
      });
    }
  };

  async function createLei() {
    setTriedToCompleteForm(true);
    const { firstName, lastName, ...restData } = data;

    const schemaValidation =
      data.formType === "new"
        ? step2FormType === "manual"
          ? await schema.safeParseAsync(data)
          : await searchSchema.safeParseAsync(data)
        : data.formType === "renew"
          ? await renewSchema.safeParseAsync(
              // data.isLevel1DataSame ? restData : data
              data
            )
          : data.formType === "transfer"
            ? await transferSchema.safeParseAsync(data)
            : await transferAndRenewSchema.safeParseAsync(data);
    const tempErrors: Record<string, any> = {};

    if (!schemaValidation.success) {
      schemaValidation.error.issues.forEach((issue) => {
        let current = tempErrors;

        issue.path.forEach((key, index) => {
          if (index === issue.path.length - 1) {
            current[key] = issue.message;
          } else {
            if (!current[key]) {
              current[key] = {};
            }
            current = current[key];
          }
        });
      });
    }

    setErrors(tempErrors);
    if (Object.values(tempErrors).length > 0) {
      return;
    }

    if (isInternalTransfer && step === 1) {
      setStep(2);
      return;
    }

    const body = {
      companyId: step2FormType === "search" ? data.companyId : null,
      // companyNameSearch: data.companyNameSearch,
      companyName: data.companyName,
      searchId: data.searchId,
      companyNumber: data.registrationNumber,
      billingAddress: {
        firstName: data.firstName,
        lastName: data.lastName,
        country: data.country,
        postalCode: data.postalCode,
        locality: data.country,
        region: data.city,
        addressLine1: data.addressLine1,
        email: data.email,
      },
      shippingAddress: {
        firstName: data.firstName,
        lastName: data.lastName,
        country: data.country,
        postalCode: data.postalCode,
        locality: data.country,
        region: data.city,
        addressLine1: data.addressLine1,
        email: data.email,
      },
      firstName: data.firstName,
      lastName: data.lastName,
      // legalJurisdiction: data.legalJurisdiction,
      legalJurisdiction: data.country,
      userComments: "",
      leiNumber: data.leiNumber,
      itemId: data.selectedCategoryItem?.id as string,
      isLevel2DataAvailable: data.isLevel2DataAvailable,
      multiYearSupport: data.selectedCategoryItem?.duration as number,
      reportingExceptionReason: (() => {
        if (data.isCompanyControlledOnlyByPrivateIndividuals) {
          return "NATURAL_PERSONS";
        } else if (data.isCompanyOwnedByAnotherCompany) {
          if (data.doesTheParentConsolidateTheResultsInTheAnnualReport) {
            if (data.isTheParentCompanyUltimateConsolidationParent) {
              if (!data.directCompanySecondLevel) {
                return "NON_PUBLIC";
              } else {
                return ""; // No exception reason needed, valid reporting case
              }
            } else {
              return "NON_CONSOLIDATING";
            }
          } else {
            return "NON_CONSOLIDATING";
          }
        } else if (
          !data.isCompanyControlledOnlyByPrivateIndividuals &&
          !data.isCompanyOwnedByAnotherCompany
        ) {
          return "NO_KNOWN_PERSON";
        } else {
          return ""; // No exception reason for fully valid data
        }
      })(),
      entityType: data.entityType,
      status: "",
      email: data.email,
      locale: selectedLanguage?.toLowerCase(),
      vat: data.vat,
      payment: {
        amount:
          ((data.selectedCategoryItem?.totalPrice as number) +
            (data.fastTrack ? 15 : 0)) *
          (1 + data.vat / 100),
        currency: "EUR",
        method:
          data.paymentMethod === "banklink"
            ? "paymentInitiation"
            : data.paymentMethod === "creditcard"
              ? "cardPayments"
              : "invoice",
        methodOptions:
          data.paymentMethod === "banklink"
            ? {
                preferredCountry: "EE",
                paymentDescription: "New Payment",
                preferredProvider: data.banklink,
              }
            : data.paymentMethod === "creditcard"
              ? {
                  preferredCountry: "EE",
                  paymentDescription: "New Payment",
                  preferredProvider: null,
                }
              : null,
      },
    };

    const { shippingAddress, billingAddress, ...restOfBody } = body;

    const tempBody = {
      ...restOfBody,
      ...(step2FormType === "search"
        ? data.addressLine1 && data.city && data.postalCode
          ? {
              shippingAddress: body.shippingAddress,
              billingAddress: body.billingAddress,
            }
          : {}
        : {
            shippingAddress: body.shippingAddress,
            billingAddress: body.billingAddress,
          }),
      ...(data.isLevel2DataAvailable
        ? data.isTheParentCompanyUltimateConsolidationParent
          ? { parentDetails: data.directCompany }
          : {
              parentDetails: data.directCompany,
              ultimateDetails: data.ultimateCompany,
            }
        : {}),
    };

    if (true) {
      if (data.formType === "new") {
        await postDataLayer(
          {
            ...tempBody,
            phone: data.phone,
            fastTrack: data.fastTrack,
            autoRenew: data.autoRenew,
            vat: data.vat,
          },
          "new"
        );
        LeiApi.createLei({
          ...tempBody,
          phone: data.phone,
          fastTrack: data.fastTrack,
          autoRenew: data.autoRenew,
          referralCode: getReferral() || undefined,
        }).then((res) => {
          if (res?.data?.paymentUrl) {
            push(res.data.paymentUrl);
          } else {
            push("/payment/return?success=true");
          }
        });
      } else if (data.formType === "renew") {
        await postDataLayer(
          {
            firstName: data.firstName,
            lastName: data.lastName,
            companyName: data.companyName,
            companyNumber: data.companyId as string,
            email: data.email,
            leiNumber: data.leiNumber,
            multiYearSupport: body.multiYearSupport,
            itemId: body.itemId,
            isLevel1DataSame: data.isLevel1DataSame as boolean,
            payment: body.payment,
            status: body.status,
            isLevel2DataAvailable: data.isLevel2DataAvailable,
            legalJurisdiction: selectedCountry?.toUpperCase(),
            entityType: data.entityType,
            userComments: "",
            // @ts-ignore
            locale: selectedLanguage?.toLowerCase(),
            fastTrack: data.fastTrack,
            autoRenew: data.autoRenew,
          },
          "renew"
        );
        LeiApi.renewLei({
          firstName: data.firstName,
          lastName: data.lastName,
          companyName: data.companyName,
          companyNumber: data.companyId as string,
          email: data.email,
          leiNumber: data.leiNumber,
          multiYearSupport: body.multiYearSupport,
          itemId: body.itemId,
          isLevel1DataSame: data.isLevel1DataSame as boolean,
          payment: body.payment,
          status: body.status,
          isLevel2DataAvailable: data.isLevel2DataAvailable,
          legalJurisdiction: selectedCountry?.toUpperCase(),
          entityType: data.entityType,
          billingAddress: body.billingAddress,
          userComments: "",
          // @ts-ignore
          locale: selectedLanguage?.toLowerCase(),
          fastTrack: data.fastTrack,
          autoRenew: data.autoRenew,
          referralCode: getReferral() || undefined,
        }).then(async (res) => {
          if (isInternalTransfer) {
            const formData = new FormData();
            formData.append("file", (uploadedPdf ?? agreement) as File);
            await LeiApi.sendAgreement(
              formData,
              "internal",
              data.leiNumber,
              data.email
            );
          }
          if (res?.data?.paymentUrl) {
            push(res.data.paymentUrl);
          } else {
            push("/payment/return?success=true");
          }
        });
      } else {
        try {
          const { companyId, searchId, ...rest } = body;
          const loaFile = await getBase64((uploadedPdf ?? agreement) as File);
          await postDataLayer(
            {
              ...rest,
              itemId: "",
              phone: data.phone,
              multiYearSupport: 0,
              loaFile: {
                fileName: "TransferAgreement.pdf",
                fileData: loaFile as string,
              },
            },
            "transfer"
          );
          LeiApi.transferLei({
            ...rest,
            itemId: "",
            phone: data.phone,
            multiYearSupport: 0,
            loaFile: {
              fileName: "TransferAgreement.pdf",
              fileData: loaFile as string,
            },
            referralCode: getReferral() || undefined,
          }).then(async (res) => {
            if (data.formType === "transferAndRenew") {
              LeiApi.renewLei({
                firstName: data.firstName,
                lastName: data.lastName,
                companyName: data.companyName,
                companyNumber: data.companyId as string,
                email: data.email,
                leiNumber: data.leiNumber,
                multiYearSupport: body.multiYearSupport,
                itemId: body.itemId,
                // MAKE IT DYNAMIC!!!!
                isLevel1DataSame: true,
                payment: body.payment,
                status: body.status,
                isLevel2DataAvailable: data.isLevel2DataAvailable,
                legalJurisdiction: selectedCountry?.toUpperCase(),
                entityType: data.entityType,
                userComments: "",
                // @ts-ignore
                locale: selectedLanguage?.toLowerCase(),
                fastTrack: data.fastTrack,
                autoRenew: data.autoRenew,
                referralCode: getReferral() || undefined,
              }).then((res: any) => {
                if (res?.data?.paymentUrl) {
                  push(res.data.paymentUrl);
                } else {
                  push("/payment/return?success=true");
                }
              });
            } else {
              push("/payment/return?success=true");
            }
          });
        } catch (error) {
          push("/payment/return?success=false");
        }
      }
    } else {
      const tempErrors = {};
      potentialErrors.map((error) => ({ ...tempErrors, [error]: "Required" }));
      setErrors((prev) => ({ ...prev, ...tempErrors }));
    }
  }

  function handleAgreeRevew() {
    setData((prev) => ({ ...prev, ...existData, formType: "renew" }));
    existData.formType === "transfer" && setIsTransferDialogOpen(true);
    setIsRenewDialogOpen(false);
  }

  function handleAgreeTransfer(type: "transfer" | "transferAndRenew") {
    setData((prev) => ({ ...prev, ...existData, formType: type }));
    setIsTransferDialogOpen(false);
  }

  function handleTransferClick() {
    const { firstName, lastName, email, phone } = data;

    if (!firstName) {
      setErrors((prev) => ({ ...prev, firstName: "First name is required" }));
    }
    if (!lastName) {
      setErrors((prev) => ({ ...prev, lastName: "Last name is required" }));
    }
    if (!email) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
    }
    if (!phone) {
      setErrors((prev) => ({ ...prev, phone: "Phone is required" }));
    }

    if (!!firstName && !!lastName && !!email && !!phone) {
      setStep(2);
    }
  }

  function clearSignature() {
    sigRef?.current?.clear();
    setSignature("");
  }

  function trimSignature() {
    setSignature(sigRef.current?.getTrimmedCanvas().toDataURL("image/png"));
  }

  useEffect(() => {
    if (data.formType === "renew") {
      setData((prev) => ({ ...prev, level1Data: null }));
    }
  }, [data.formType]);

  useEffect(() => {
    if (!triedToCompleteForm) return;
    const { firstName, lastName, ...restData } = data;
    const schemaValidation =
      data.formType === "new"
        ? step2FormType === "manual"
          ? schema.safeParse(data)
          : searchSchema.safeParse(data)
        : data.formType === "renew"
          ? renewSchema.safeParse(data.isLevel1DataSame ? restData : data)
          : data.formType === "transfer"
            ? transferSchema.safeParse(data)
            : transferAndRenewSchema.safeParse(data);
    const tempErrors: Record<string, any> = {};

    if (!schemaValidation.success) {
      if (!schemaValidation.success) {
        schemaValidation.error.issues.forEach((issue) => {
          let current = tempErrors;

          issue.path.forEach((key, index) => {
            if (index === issue.path.length - 1) {
              current[key] = issue.message;
            } else {
              if (!current[key]) {
                current[key] = {};
              }
              current = current[key];
            }
          });
        });
      }
    }

    setErrors(tempErrors);
  }, [data, triedToCompleteForm]);

  useEffect(() => {
    setData((prevState) => ({
      ...prevState,
      formType,
    }));
  }, []);

  useEffect(() => {
    if (signature || uploadedPdf) {
      setData((prev) => ({ ...prev, agreement: true }));
    }
  }, [signature, uploadedPdf]);

  useEffect(() => {
    if (leiFormData.type === "transfer" && leiFormData.data) {
      const { data: leiData } = leiFormData;
      leiData.leiNumber &&
        GleifApi.getById(leiData.leiNumber)
          .then((res) => res.data.data)
          .then((data) => {
            const { relationships, attributes } = data;
            let body = {
              name: leiData.companyName,
              leiNumber: leiData.leiNumber,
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
      setData((prevState) => ({
        ...prevState,
        companyName: leiFormData?.data?.companyName || "",
        companyId: leiFormData?.data?.companyId || "",
        registrationNumber: leiFormData?.data?.companyNumber || "",
        legalJurisdiction: leiFormData.data?.legalJurisdiction || "",
        leiNumber: leiFormData.data?.leiNumber || "",
      }));
    }
  }, [leiFormData]);

  useEffect(() => {
    if (!!existData) {
      setData((prev) => ({
        ...prev,
        companyId: existData.registrationNumber,
        companyName: existData.name,
      }));

      LeiApi.checkLei(existData.registrationNumber).then((res: any) => {
        setIsInternalTransfer(res.data as boolean);
      });

      if (existData.formType === "transfer") {
        (formType !== "transfer" ||
          getDaysBetween(new Date(), new Date(existData.nextAllocationLevel)) <
            60 ||
          existData.status === "LAPSED") &&
          setIsTransferDialogOpen(true);
        setData((prev) => ({
          ...prev,
          ...existData,
          formType: prev.formType === "renew" ? "transfer" : "new",
          companyName: existData.name,
        }));
      } else if (formType !== "renew") {
        setIsRenewDialogOpen(true);
      } else if (formType === "renew" && existData.formType === "renew") {
        setData((prev) => ({
          ...prev,
          ...existData,
          formType: "renew",
          companyName: existData.name,
        }));
      }
    }
  }, [existData]);

  useEscClick(() => close());

  return (
    <>
      {isTransferDialogOpen && (
        <Dialog
          close={() => {
            setIsTransferDialogOpen(false);
            setData((prev) => ({
              ...dummyLeiForm,
              formType: prev.formType === "new" ? "new" : null,
            }));
            setExistData(null);
          }}
          clickOutside={false}
          className="!h-fit min-h-fit"
        >
          <div className="w-full">
            <div className="col-span-2 main:col-span-1 flex flex-col gap-[60px]">
              <h1 className="uppercase text-[40px] font-semibold text-primary leading-[30px]">
                {t("attention")}!
              </h1>
              <div className="flex flex-col gap-5 [&>div]:leading-[12px]">
                <div className="text-dark">
                  LEI:{" "}
                  <span className="text-[#aaa]">{existData.leiNumber}</span>
                </div>
                <div className="text-dark">
                  LEI {t("nextRenewalDate")}{" "}
                  <span className="text-[#aaa]">
                    {new Date(
                      existData.nextAllocationLevel
                    ).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="text-[16px] !font-thin">
                <p>
                  {t("leiCodeCurrentlyManagedBy").replace(
                    "{from_company}",
                    existData.leiIssuer.marketingName + "."
                  )}
                </p>
                <br />
                <p>{t("transferProcess")}</p>

                <ol className="ml-2">
                  <li>1. {t("transferOnlyExp")}</li>
                  <li>2. {t("transferAndRenewExp")}</li>
                </ol>
              </div>
              <div className="flex self-start gap-4">
                <Button
                  onClick={() => handleAgreeTransfer("transfer")}
                  label={t("transferOnly")}
                  className="w-fit pr-5"
                ></Button>

                {(getDaysBetween(
                  new Date(),
                  new Date(existData.nextAllocationLevel)
                ) < 60 ||
                  existData.status === "LAPSED") && (
                  <Button
                    onClick={() => handleAgreeTransfer("transferAndRenew")}
                    label={t("transferAndRenew")}
                    className="w-fit pr-5"
                  ></Button>
                )}
              </div>
            </div>
          </div>
        </Dialog>
      )}
      {isRenewDIalogOpen && (
        <Dialog
          close={() => {
            setIsRenewDialogOpen(false);
            setData((prev) => ({ ...prev, leiNumber: "" }));
          }}
          clickOutside={false}
        >
          <div className="w-full">
            <div className="col-span-2 main:col-span-1 flex flex-col gap-[60px]">
              <h1 className="uppercase text-[40px] font-semibold text-primary">
                {t("attention")}!
              </h1>
              <div className="text-[16px] !font-thin">
                {t("leiCodeOverlaps")}
              </div>
              <div className="flex flex-col gap-5 [&>div]:leading-[12px]">
                <div className="text-dark">
                  LEI:{" "}
                  <span className="text-[#aaa]">{existData.leiNumber}</span>
                </div>
                <div className="text-dark">
                  {t("company")}:{" "}
                  <span className="text-[#aaa]">{existData.name}</span>
                </div>
                <div className="text-dark">
                  {t("formRegistrationNumberLabel")}:{" "}
                  <span className="text-[#aaa]">
                    {existData.registrationNumber}
                  </span>
                </div>
                <div className="text-dark">
                  {t("nextAllocationDate")}:{" "}
                  <span className="text-[#aaa]">
                    {new Date(
                      existData.nextAllocationLevel
                    ).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-dark">
                  {t("status")}:{" "}
                  <span className="text-[#aaa]">
                    {t(existData.status.toLowerCase()).toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="!font-thin">
                {t("ifItIsYourData")}{" "}
                <span className="text-primary">
                  {t("select")} &quot;
                  {t(
                    isInternalTransfer
                      ? "agreeAndRenewInternalTransfer"
                      : "agreeAndRenew"
                  ).toLowerCase()}
                  &quot;
                </span>{" "}
                {t("toContinueWithLei")}.
              </div>

              <div className="flex gap-5 [&>button]:pr-10">
                <Button
                  onClick={handleAgreeRevew}
                  label={t(
                    isInternalTransfer
                      ? "agreeAndRenewInternalTransfer"
                      : "agreeAndRenew"
                  )}
                ></Button>
              </div>
            </div>
          </div>
        </Dialog>
      )}
      {step === 1 && (
        <div
          className={
            "fixed left-0 top-0 !w-screen !h-screen bg-white z-[200] overflow-y-auto"
          }
        >
          <div className={"box"}>
            <div
              className={
                "flex justify-between items-center sticky top-0 w-full py-8 border-b border-b-[#D7D7D7]  bg-white z-[200] "
              }
            >
              <h2
                className={
                  "text-dark min-[1100px]:leading-[40px] min-[1100px]:text-[36px] sm:text-[28px]  text-[20px] font-bold "
                }
              >
                {data.formType === "new" && t("newLei")}
                {data.formType === "renew" && t("renewLei")}
                {(data.formType === "transfer" ||
                  data.formType === "transferAndRenew") &&
                  t("transferLei")}
              </h2>
              <button
                onClick={close}
                className={
                  "w-12 h-12 bg-primary flex items-center justify-center rounded-full"
                }
              >
                <Icons.Cross className={"[&>rect]:fill-white"} />
              </button>
            </div>

            {data.formType !== "transfer" ? (
              <Step1 data={data} setData={setData} packages={packages} categories={categories} />
            ) : null}
            <Step2
              data={data}
              setData={setData}
              setExistData={setExistData}
              formType={step2FormType}
              setFormType={setStep2FormType}
              setIsRenewDialogOpen={setIsRenewDialogOpen}
              errors={errors}
            />
            <>
              <Step3
                data={data}
                setData={setData}
                errors={errors}
                setPotentialErrors={setPotentialErrors}
              />
              {isBooleanAndTrue(
                data.doesTheParentConsolidateTheResultsInTheAnnualReport
              ) && (
                <ParentCompanyDetails
                  data={data}
                  setData={setData}
                  errors={errors}
                />
              )}
            </>
            {data.formType !== "transfer" &&
            data.formType !== "transferAndRenew" ? (
              <>
                {/* {data.formType !== "new" ? ( */}
                {/* ) : null} */}
                <CheckDatas data={data} setData={setData} packages={packages} />
                <PaymentMethod
                  data={data}
                  setData={setData}
                  createLei={() =>
                    // isInternalTransfer ? setStep(2) : createLei()
                    createLei()
                  }
                  errors={errors}
                />
              </>
            ) : (
              <div className="flex justify-end gap-10">
                <div className="min-w-max mb:min-w-[312px] mb:w-[312px]"></div>
                <button
                  className={
                    "bg-dark text-white text-20  h-[64px] rounded-[12px] w-full max-w-[885px] mb-4"
                  }
                  onClick={handleTransferClick}
                >
                  {t("transfer")}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 2 && (
        <div
          className={
            "fixed left-0 top-0 !w-screen !h-screen bg-white z-[200] overflow-y-auto"
          }
        >
          <div className={"box"}>
            <div className="flex justify-between items-center border-b border-b-[#D7D7D7]">
              <div className="flex gap-4 justify-start items-center">
                <div className="rounded-full h-[40px] w-[45px] flex items-center justify-center overflow-hidden">
                  <img
                    src={`/flags/${data.country.toLowerCase()}`}
                    alt={data.companyName}
                    className="object-cover h-10"
                  />
                </div>
                <div
                  className={
                    "flex justify-between items-center sticky top-0 w-full py-8  bg-white z-[200] text-32"
                  }
                >
                  {data.companyName}
                </div>
              </div>

              <button
                onClick={close}
                className={
                  "w-12 h-12 bg-primary flex items-center justify-center rounded-full"
                }
              >
                <Icons.Cross className={"[&>rect]:fill-white"} />
              </button>
            </div>

            <div className="grid grid-cols-4 w-full mt-5 mb-4">
              <PDFViewer className="!w-full h-full col-span-3 rounded-lg">
                {isInternalTransfer ? (
                  <InternalTransferAgreement
                    data={{ ...data, ...existData }}
                    signature={signature}
                    setAgreement={setAgreement}
                  />
                ) : (
                  <TransferAgreement
                    data={{ ...data, ...existData }}
                    signature={signature}
                    setAgreement={setAgreement}
                  />
                )}
              </PDFViewer>

              <div className="bg-[#f3f3f3] rounded-lg p-8 ml-14">
                <div className="flex gap-2 pb-3 mb-3 text-primary border-b border-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                    <path d="m15 5 3 3" />
                  </svg>
                  Allkirjastamine
                </div>
                <div className="text-[#a3a3a3] text-[14px]">
                  <p className="mb-3">
                    Dokumenti saavad allkirjastada ainult ettevötte volitatud
                    esindajad. Volitatud esindajana esinemine on keelatud
                    seaduse ia meie üldtingimustega ning kujutab endast
                    identiteedipettust.
                  </p>

                  <p className="text-dark font-semibold">
                    Ees- ja perekonnanimi:
                  </p>
                  <Input className="!h-10 mb-3" />
                  <div className="relative">
                    {signature ? (
                      <img
                        src={signature}
                        className="max-h-[300px] w-full"
                        alt="signature"
                      />
                    ) : (
                      <SignaturePad
                        ref={sigRef}
                        canvasProps={{
                          className:
                            "border-2 border-dashed border-[#a3a3a3] rounded-md bg-white w-full h-[180px]",
                        }}
                      ></SignaturePad>
                    )}
                    <button
                      onClick={clearSignature}
                      className="absolute bottom-2 right-2 p-1 rounded-md bg-[#e3e3e3]"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        <line x1="10" x2="10" y1="11" y2="17" />
                        <line x1="14" x2="14" y1="11" y2="17" />
                      </svg>
                    </button>
                  </div>
                  {!signature && (
                    <button
                      onClick={trimSignature}
                      className="bg-primary rounded-md w-full py-2 mt-3 text-white select-none"
                    >
                      Lisa allkiri
                    </button>
                  )}

                  <p className="my-3">
                    Laadi alla PDF dokument. Allkirjasta see digitaalselt või
                    käsitsi ning laadi seejärel siia üles.
                  </p>

                  <p className="mt-3">
                    NB! Oma turvalisuse ja privatsuse huvides ära laadi üles
                    dokumente, mis sisaldavad sinu privaatseid isikuandmeid (nt
                    passi- või krediitkaardi koopia).
                  </p>

                  <div className="border border-dark/50 rounded-md text-[12px] mt-3">
                    <div className="flex justify-between p-2 border-b border-dark/50">
                      <div className="flex gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                        </svg>
                        Allkirjastamata dokument
                      </div>
                      <PDFDownloadLink
                        document={
                          isInternalTransfer ? (
                            <InternalTransferAgreement
                              data={{ ...data, ...existData }}
                              signature={signature}
                            />
                          ) : (
                            <TransferAgreement
                              data={{ ...data, ...existData }}
                              signature={signature}
                            />
                          )
                        }
                        fileName="transfer_agreement.pdf"
                        className="text-primary bg-transparent"
                      >
                        {({ blob, url, loading, error }) => {
                          return loading ? "Loading document..." : "Laadi alla";
                        }}
                      </PDFDownloadLink>
                    </div>
                    <div className="flex justify-between p-2">
                      <div className="flex gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                        </svg>
                        {uploadedPdf
                          ? uploadedPdf.name
                          : "Allkirjastatud dokument"}
                      </div>
                      <button
                        onClick={() => {
                          ipnutRef.current.click();
                        }}
                        className="text-primary bg-transparent"
                      >
                        Laadi üles
                      </button>
                      <input
                        type="file"
                        accept=".pdf"
                        ref={ipnutRef}
                        onChange={(e) => {
                          setUploadedPdf(e.target.files?.[0] ?? null);
                        }}
                        className="hidden"
                      />
                    </div>
                  </div>
                  {(signature || uploadedPdf) && (
                    <button
                      onClick={() => createLei()}
                      className="bg-primary rounded-md w-full py-2 mt-3 text-white select-none"
                    >
                      Lõpeta
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LeiModalForm;
