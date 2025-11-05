import React, { FC, ReactNode, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useGetGleifById } from "@/lib/api/queries";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { ChevronRight } from "@/assets/icons";
import dayjs from "dayjs";
import { useTranslation } from "@/hooks/use-translation";
import { twMerge } from "tailwind-merge";
import Button from "@/components/ui/button";
import Dialog from "@/components/ui/dialog";

export interface CompanyPageProps {}

const CompanyPage: FC<CompanyPageProps> = () => {
  const { query, isReady, locale } = useRouter();
  const { data: company } = useGetGleifById({
    id: query.id as string,
    enabled: isReady,
  });
  const { t } = useTranslation();
  const [referralUrl, setReferralUrl] = useState<string | null>(null);
  const [showLinkDialog, setShowLinkDialog] = useState(false);

  function handleCreateReferralLink() {
    const lei = company?.data?.data?.attributes?.lei;
    const currentLocale = (locale as string) || "en-ee";
    const origin =
      process.env.NODE_ENV === "production"
        ? "https://leipartner.com"
        : "http://localhost:3000";
    if (lei) {
      // Use exact company LEI as code (no random suffix)
      setReferralUrl(`${origin}/${currentLocale}/?ref=${lei}`);
      setShowLinkDialog(true);
    }
  }

  function fallbackCopy(text: string) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
    } catch {}
    document.body.removeChild(ta);
  }

  function copyToClipboard(text: string) {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }
  return (
    <>
      <Head>
        <title>
          {company?.data?.data?.attributes?.entity?.legalName?.name}
        </title>
        <meta
          property="og:url"
          content={`https://leipartner.com/${locale}/company/${query?.id}`}
        />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <main className={"box "}>
        <div
          className={
            "flex justify-between items-start  mt-20 max-[750px]:flex-col"
          }
        >
          <Link
            href={"/"}
            className={
              "flex items-center gap-2 text-[20px] font-medium text-dark group trans hover:text-primary"
            }
          >
            <Icons.ChevronLeft
              className={"group-hover:[&>path]:stroke-primary"}
            />{" "}
            {t("backToHome")}
          </Link>
          <div className={"flex-1 flex justify-end mr-40 mt-1"}>
            <Button label={"Create referral link"} className="w-[250px]" onClick={handleCreateReferralLink} />
          </div>
          <div className={"max-[750px]:self-left max-[750px]:mt-10"}>
            <div className={"flex gap-4 items-center"}>
              <Icons.EstonianFlag />
              <h1
                className={
                  "font-bold text-black text-[30px] sm:text-[40px] leading-[44px]"
                }
              >
                {company?.data?.data?.attributes?.entity.legalName.name}
              </h1>
            </div>
            <div className={"flex gap-5 mt-7 "}>
              <p className={"font-medium text-dark"}>
                {company?.data?.data?.attributes?.lei}
              </p>
            </div>
          </div>
          {showLinkDialog && (
            <Dialog close={() => setShowLinkDialog(false)} className="nb:col-span-4 nb:col-start-4 w-[560px] max-w-[90vw] h-auto min-h-fit py-6 px-6 rounded-[16px]">
              <div className="max-w-[520px]">
                <h3 className="text-[20px] font-semibold mb-2">Use this link</h3>
                <p className="text-[#555] text-[14px] mb-4">
                Invite your partner to join us using this link! When they sign up through your link and purchase Leicode, you’ll unlock an exclusive bonus as our thank-you for sharing.
                </p>
                <div className="border border-[#D7D7D7] rounded-lg p-3 break-all mb-5">{referralUrl}</div>
                <div className="flex gap-3 justify-end">
                  <button
                    className="px-4 py-2 rounded-full border border-borderGray hover:border-dark trans"
                    onClick={() => {
                      if (referralUrl) copyToClipboard(referralUrl);
                      setShowLinkDialog(false);
                    }}
                  >
                    Copy link
                  </button>
                  <button
                    className="px-4 py-2 rounded-full bg-primary text-white trans"
                    onClick={() => {
                      if (referralUrl) window.open(referralUrl, '_blank', 'noopener,noreferrer');
                      setShowLinkDialog(false);
                    }}
                  >
                    Open link
                  </button>
                </div>
              </div>
            </Dialog>
          )}
        </div>

        <div className={"w-full h-[1px] bg-[#D7D7D7] my-20"} />
        <div className={"grid grid-cols-2 gap-10 w-full"}>
          <Section
            title={t("companyDetailsSection")}
            className="col-span-2 md:col-span-1"
          >
            <SectionItem name={t("legalName")}>
              {company?.data?.data?.attributes?.entity?.legalName?.name || ""}
            </SectionItem>
            <SectionItem name={t("companyStatus")}>
              {company?.data?.data?.attributes?.entity?.status === "ACTIVE" ? (
                <span className={"text-primary"}>{t("active")}</span>
              ) : (
                <span className={"text-[#FF3F3F]"}>{t("disable")}</span>
              )}
            </SectionItem>{" "}
            <SectionItem name={t("entityCategory")}>
              {company?.data?.data?.attributes?.entity?.category || ""}
            </SectionItem>{" "}
            <SectionItem name={t("entityCreatedAt")}>
              {dayjs(
                company?.data?.data?.attributes?.entity?.creationDate
              ).format("YYYY-MM-DD") || ""}
            </SectionItem>{" "}
            <SectionItem name={t("legalFormOfTheCompany")}>
              {company?.data?.data?.attributes?.entity?.legalForm?.id || ""}
            </SectionItem>{" "}
            <SectionItem name={t("validatedAt")}>
              {company?.data?.data?.attributes?.registration.validatedAt.id ||
                ""}
            </SectionItem>
            <SectionItem name={t("validatedAs")}>
              {company?.data?.data?.attributes?.registration.validatedAs || ""}
            </SectionItem>
          </Section>
          <Section
            title={t("registrationDetails")}
            className="col-span-2 md:col-span-1"
          >
            <SectionItem name={t("leiNumber")}>
              {company?.data?.data?.attributes?.lei}
            </SectionItem>
            <SectionItem name={t("status")}>
              {company?.data?.data?.attributes?.registration.status ===
              "ISSUED" ? (
                <span className={"text-primary"}>{t("issued")}</span>
              ) : (
                <span className={"text-[#FF3F3F]"}>{t("lapsed")}</span>
              )}
            </SectionItem>
            <SectionItem name={t("initialRegistrationDate")}>
              {dayjs(
                company?.data?.data?.attributes?.registration
                  ?.initialRegistrationDate
              ).format("YYYY-MM-DD")}
            </SectionItem>{" "}
            <SectionItem name={t("lastUpdateDate")}>
              {dayjs(
                company?.data?.data?.attributes?.registration?.lastUpdateDate
              ).format("YYYY-MM-DD")}
            </SectionItem>{" "}
            <SectionItem name={t("nextRenewalDate")}>
              {dayjs(
                company?.data?.data?.attributes?.registration?.nextRenewalDate
              ).format("YYYY-MM-DD")}
            </SectionItem>{" "}
            <SectionItem name={t("managingLou")}>
              {company?.data?.data?.attributes?.registration?.managingLou}
            </SectionItem>{" "}
            <SectionItem name={t("validationSources")}>
              {
                company?.data?.data?.attributes?.registration
                  ?.corroborationLevel
              }
            </SectionItem>
          </Section>
        </div>
        <div className={"w-full h-[1px] bg-[#D7D7D7] my-20"} />
        <div className={"flex gap-10  w-ful max-[1000px]:flex-col"}>
          <Section title={t("legalAddress")}>
            <SectionItem name={t("registrationAddress")}>
              {company?.data?.data?.attributes?.entity.legalAddress.addressLines.join(
                ", "
              ) || ""}
            </SectionItem>{" "}
            <SectionItem name={t("postalCode")}>
              {company?.data?.data?.attributes?.entity.legalAddress
                .postalCode || ""}
            </SectionItem>{" "}
            <SectionItem name={t("townAndVillage")}>
              {company?.data?.data?.attributes?.entity.legalAddress.city || ""}
            </SectionItem>
            <SectionItem name={t("areaCode")}>
              {company?.data?.data?.attributes?.entity.legalAddress.region ||
                ""}
            </SectionItem>
            <SectionItem name={t("country")}>
              {company?.data?.data?.attributes?.entity.legalAddress.country ||
                ""}
            </SectionItem>
          </Section>
          <Section title={t("headOfficeAddress")}>
            <SectionItem name={"Address"}>
              {company?.data?.data?.attributes?.entity.headquartersAddress.addressLines.join(
                ", "
              ) || ""}
            </SectionItem>{" "}
            <SectionItem name={t("postalCode")}>
              {company?.data?.data?.attributes?.entity.headquartersAddress
                .postalCode || ""}
            </SectionItem>{" "}
            <SectionItem name={t("townAndVillage")}>
              {company?.data?.data?.attributes?.entity.headquartersAddress
                .city || ""}
            </SectionItem>{" "}
            <SectionItem name={t("areaCode")}>
              {company?.data?.data?.attributes?.entity.headquartersAddress
                .region || ""}
            </SectionItem>{" "}
            <SectionItem name={t("country")}>
              {company?.data?.data?.attributes?.entity.headquartersAddress
                .country || ""}
            </SectionItem>
          </Section>
        </div>
        <div className={"w-full h-[1px] bg-[#D7D7D7] my-20"} />
      </main>
    </>
  );
};

const Section = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className={twMerge("w-full", className)}>
      <h2
        className={
          "text-primary mb-10 text-[24px] font-medium leading-[28.8px]"
        }
      >
        {title}
      </h2>
      <div className={"border rounded-[20px]  p-10 border-[#D7D7D7] w-full"}>
        {children}
      </div>
    </div>
  );
};

const SectionItem = ({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) => {
  return (
    <div
      className={
        "flex items-start justify-between py-8 border-b border-b-[#D7D7D7] gap-10 first:pt-0 last:border-b-0 last:pb-0 max-sm:flex-col max-sm:gap-2"
      }
    >
      <p className={"text-dark font-medium"}>{name}</p>
      <p className={"text-[#AAAAAA] font-medium"}>{children}</p>
    </div>
  );
};
export default CompanyPage;
