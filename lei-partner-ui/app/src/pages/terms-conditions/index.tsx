"use client";

import { useLanguages } from "@/hooks/use-languages";
import { useTranslation } from "@/hooks/use-translation";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function TermsPageEn() {
  const { t } = useTranslation();
  const { selectedLanguage } = useLanguages();
  const { push, locale } = useRouter();

  useEffect(() => {
    if (selectedLanguage === "ET") {
      push("/muugitingimused", "/muugitingimused", { locale: locale });
    }
  }, [selectedLanguage]);

  return selectedLanguage === "EN" ? (
    <>
      <Head>
        <title>Terms and Conditions</title>
        <meta property="og:url" content={`https://leipartner.com/${locale}/terms-conditions`} />
      </Head>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">
          Terms of Service – LEI Partner (Leipartner OÜ)
        </h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            1. General Information
          </h2>
          <p className="mb-4">
            Leipartner OÜ (LEI code:{" "}
            <Link href="https://search.gleif.org/#/record/98450073703F59B5E047">
              {" "}
              98450073703F59B5E047
            </Link>
            ) operates in Estonia under the brand <strong>
              LEI Partner
            </strong>{" "}
            as an LEI registration agent. We collaborate with LOU (Local
            Operating Unit) <strong>Ubisecure Oy (RapidLEI)</strong> (LEI code:
            <Link href="https://search.gleif.org/#/record/529900T8BM49AURSDO55">
              {" "}
              529900T8BM49AURSDO55
            </Link>
            ) to facilitate LEI registration, renewal, and transfer services.
          </p>
          <p className="mb-4">
            <strong>Company Information:</strong>
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Company Name:</strong> Leipartner OÜ
            </li>
            <li>
              <strong>Address:</strong> Männi tee 13a, Kastre parish, Haaslava
              village, Tarturnaa, 62107
            </li>
            <li>
              <strong>Email:</strong> info@leipartner.com
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            2. LEI Application, Renewal & Transfer Process
          </h2>
          <h3 className="text-xl font-semibold mb-2">
            2.1. Submitting an Application
          </h3>
          <p className="mb-4">
            To obtain a new LEI, renew an existing LEI, or transfer an LEI,
            applicants must complete the online application form, verify the
            provided details, and process the payment via{" "}
            <strong>credit card, invoice, or bank link</strong>.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            2.2. Applicant Responsibilities
          </h3>
          <p className="mb-4">By submitting an application, the applicant:</p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              Confirms their legal authority to act on behalf of the entity
              requesting the LEI.
            </li>
            <li>
              Ensures the accuracy of submitted data and acknowledges that LEI
              Partner may share the necessary information with the chosen{" "}
              <strong>LOU.</strong>
            </li>
            <li>
              Grants permission to LEI Partner to accept and sign user
              agreements with the LOU on their behalf.
            </li>
            <li>
              Authorizes LEI Partner to manage the LEI, including application
              submission, renewal processing, and transfer execution.
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">
            2.3. LEI Transfer Requirements
          </h3>
          <p className="mb-4">
            When transferring an LEI to LEI Partner, the applicant acknowledges:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>A potential change of LOU during the process.</li>
            <li>
              The necessity to transfer LEI management to LEI Partner before any
              updates can be processed.
            </li>
            <li>
              The possibility of a renewal period adjustment when transferring
              from another provider.
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">
            2.4. LEI Processing Timeline
          </h3>
          <p className="mb-4">
            <strong>New LEI issuance:</strong> Typically completed within{" "}
            <strong>1–3 hours.</strong>
          </p>
          <p className="mb-4">
            <strong>LEI renewal or transfer:</strong> May take up to{" "}
            <strong>7 days.</strong>
          </p>
          <p className="mb-4">
            <strong>
              Complex cases (e.g., parent company or fund relationships):
            </strong>{" "}
            Processing can extend to <strong>48 hours.</strong>
          </p>

          <h3 className="text-xl font-semibold mb-2">
            2.5. Required Documentation
          </h3>
          <p className="mb-4">
            LEI Partner may request supporting documents, including but not
            limited to:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>Power of attorney</li>
            <li>Business registration documents</li>
            <li>Proof of authorized representatives</li>
            <li>Company ownership and parent company details</li>
            <li>Fund relationship documentation</li>
          </ul>
          <p className="mb-4">
            Failure to provide the required documents may result in processing
            delays or application rejection.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            3. Multi-Year LEI Renewals & Auto-Renewal
          </h2>
          <h3 className="text-xl font-semibold mb-2">
            3.1. Prepaid LEI Renewals
          </h3>
          <p className="mb-4">
            Customers can prepay for <strong>up to five years</strong> of LEI
            renewals for convenience. LEI Partner ensures the renewal is
            processed annually within the selected period.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            3.2. Auto-Renewal Option
          </h3>
          <p className="mb-4">
            Customers may opt for automatic annual renewal.
          </p>
          <p className="mb-4">
            Payment for auto-renewal is processed{" "}
            <strong>60 days before the expiration date</strong> from the
            original payment method.
          </p>
          <p className="mb-4">
            Customers receive an email notification before the charge, allowing
            five days to update LEI data or cancel auto-renewal.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            3.3. Renewal Policy on Transfer
          </h3>
          <p className="mb-4">
            If a customer transfers their LEI to another provider before
            completing a prepaid renewal period, the{" "}
            <strong>remaining paid period is forfeited</strong> and{" "}
            <strong>non-refundable.</strong>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            4. Pricing & Additional Fees
          </h2>
          <h3 className="text-xl font-semibold mb-2">4.1. Pricing Structure</h3>
          <p className="mb-4">
            The fees for new LEI registration, renewals, and transfers are
            available on our <strong>official pricing page</strong>.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            4.2. Additional Service Fees
          </h3>
          <p className="mb-4">
            <strong>Parent company data validation:</strong> €10 per year per
            parent.
          </p>
          <p className="mb-4">
            <strong>Fund relationship validation:</strong> €10 per year.
          </p>
          <p className="mb-4">
            <strong>Expedited processing (if available):</strong> €15 additional
            fee.
          </p>

          <h3 className="text-xl font-semibold mb-2">4.3. VAT & GLEIF Fees</h3>
          <p className="mb-4">
            Prices <strong>exclude VAT</strong> where applicable.
          </p>
          <p className="mb-4">
            All fees include the <strong>GLEIF charge.</strong>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Refund Policy</h2>
          <h3 className="text-xl font-semibold mb-2">
            5.1. Requesting a Refund
          </h3>
          <p className="mb-4">
            Refund requests must be sent to <strong>info@leipartner.com</strong>{" "}
            and will be processed within <strong>7 days.</strong> Refunds may
            take up to <strong>30 days</strong> to appear in the customer&apos;s
            account, depending on the payment provider.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            5.2. Refund Processing Fee
          </h3>
          <p className="mb-4">
            A <strong>€30</strong> service fee applies to all refunds.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            5.3. Non-Refundable Situations
          </h3>
          <p className="mb-4">
            LEI Partner adheres to the refund policy stated in the GLEIF RA
            Governance Framework (RAGF).
          </p>
          <p className="mb-4">Refunds will not be issued if:</p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              The application is considered final (payment received and
              processing started).
            </li>
            <li>An LEI has already been renewed or transferred.</li>
            <li>
              The customer purchased a multi-year renewal and later decides they
              no longer need the LEI.
            </li>
            <li>
              Required information was not provided within 60 days, preventing
              the LEI from being issued, renewed, or transferred.
            </li>
          </ul>
          <p className="mb-4">
            However, since LEI registration and renewal involve processing
            costs, service fees may apply if work has already been performed.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            6. Third-Party Services
          </h2>
          <h3 className="text-xl font-semibold mb-2">
            6.1. Use of External Service Providers
          </h3>
          <p className="mb-4">
            To ensure high-quality service, <strong>LEI Partner</strong> may
            collaborate with third-party providers for:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>Web hosting and platform management.</li>
            <li>Secure payment processing.</li>
            <li>Customer communication (emails, notifications).</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">
            6.2. Customer Data & Third Parties
          </h3>
          <p className="mb-4">
            Third-party providers may access customer data{" "}
            <strong>only to the extent necessary</strong> for service
            fulfillment.
          </p>
          <p className="mb-4">
            LEI Partner ensures{" "}
            <strong>all third-party providers comply with data security</strong>{" "}
            and confidentiality agreements.
          </p>

          <h3 className="text-xl font-semibold mb-2">
            6.3. Direct Communication by Third Parties
          </h3>
          <p className="mb-4">
            In some cases, third-party partners (e.g., payment processors or
            legal verification services) may contact customers directly
            regarding their applications.
          </p>

          <h3 className="text-xl font-semibold mb-2">6.4. Customer Consent</h3>
          <p className="mb-4">
            By using LEI Partner services, customers{" "}
            <strong>acknowledge and consent</strong> to the involvement of
            third-party service providers for processing LEI applications,
            renewals, and data verification.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            7. Governing Law & Final Provisions
          </h2>
          <h3 className="text-xl font-semibold mb-2">7.1. Applicable Law</h3>
          <p className="mb-4">
            All agreements and disputes arising from the use of{" "}
            <strong>LEI Partner</strong>
            services shall be governed by the <strong>laws of Estonia.</strong>
          </p>

          <h3 className="text-xl font-semibold mb-2">
            7.2. Responsibility of the Client
          </h3>
          <p className="mb-4">
            The customer is <strong>fully responsible</strong> for ensuring that
            the LEI registration, renewal, and transfer processes comply with
            their company&apos;s internal regulations.{" "}
            <strong>LEI Partner</strong> acts solely as a registration agent and
            is not liable for any legal or financial consequences related to the
            LEI.
          </p>
        </section>
      </div>
    </>
  ) : (
    <div className="min-h-screen"></div>
  );
}
