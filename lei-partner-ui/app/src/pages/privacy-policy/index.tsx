"use client";

import { useLanguages } from "@/hooks/use-languages";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function PolicyPageEn() {
  const { selectedLanguage } = useLanguages();
  const { push, locale } = useRouter();

  useEffect(() => {
    if (selectedLanguage === "ET") {
      push("/privaatsuspoliitika", "/privaatsuspoliitika", { locale: locale });
    }
  }, [selectedLanguage]);

  return selectedLanguage === "EN" ? (
    <>
      <Head>
        <title>Privacy Policy</title>
        <meta
          property="og:url"
          content={`https://leipartner.com/${locale}/privacy-policy`}
        />
      </Head>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">
          Privacy Policy – LEI Partner (Leipartner OÜ)
        </h1>
        <p className="mb-4 italic">Last updated: 10 Feb 2025</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
          <p className="mb-4">
            Leipartner OÜ (
            <strong>
              &quot;LEI Partner,&quot; &quot;we,&quot; &quot;us,&quot; or
              &quot;our&quot;
            </strong>
            ) is committed to protecting your privacy. This Privacy Policy
            explains how we collect, use, and protect your personal data when
            you use our services.
          </p>
          <p className="mb-4">
            We process personal data in accordance with the{" "}
            <strong>
              General Data Protection Regulation (GDPR) (EU 2016/679)
            </strong>{" "}
            and Estonian data protection laws.
          </p>
          <p className="mb-4">
            <strong>Company Information:</strong>
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Company Name:</strong> Leipartner OÜ
            </li>
            <li>
              <strong>Registration Number:</strong> 16852053
            </li>
            <li>
              <strong>Address:</strong> Männi tee 13a, Kastre parish, Haaslava
              village, Tartumaa, 62107, Estonia
            </li>
            <li>
              <strong>Email:</strong> info@leipartner.com
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            2. What Personal Data We Collect
          </h2>
          <p className="mb-4">
            We collect public company data required for LEI registration and
            renewal, including:
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border px-4 py-2">Category</th>
                <th className="border px-4 py-2">Data Collected</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">Company Data</td>
                <td className="border px-4 py-2">
                  Company name, company ID, LEI code, address (if required)
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Owner Data</td>
                <td className="border px-4 py-2">
                  Name, surname (for LEI registration purposes)
                </td>
              </tr>
            </tbody>
          </table>
          <p className="mb-4">
            We do not store passwords, sensitive personal data, or any
            confidential information. All data we collect is publicly available
            in official company registries and on the GLEIF website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            3. Why We Collect Your Data
          </h2>
          <p className="mb-4">
            We use personal data strictly for the following purposes:
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border px-4 py-2">Purpose</th>
                <th className="border px-4 py-2">Legal Basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">
                  LEI registration, renewal, and transfer
                </td>
                <td className="border px-4 py-2">Performance of a contract</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Processing payments</td>
                <td className="border px-4 py-2">Legal obligation</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">
                  Customer support and communication
                </td>
                <td className="border px-4 py-2">Legitimate interest</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">
                  Compliance with financial regulations (e.g., AML laws)
                </td>
                <td className="border px-4 py-2">Legal obligation</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            4. How We Share Your Data
          </h2>
          <p className="mb-4">
            We only share necessary data with trusted third parties for service
            fulfillment:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>LOU Ubisecure Oy (RapidLEI)</strong> – To process LEI
              registrations.
            </li>
            <li>
              <strong>Montonio (Payment Provider)</strong> – We only share the
              amount and currency of transactions, no confidential customer
              data.
            </li>
            <li>
              <strong>Government authorities</strong> (if required by law).
            </li>
          </ul>
          <p className="mb-4">
            To comply with GLEIF regulations, we share specific LEI contact
            details with:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>RapidLEI (Ubisecure Oy)</strong>, our accredited LEI
              issuer, for processing and maintaining LEI records.
            </li>
            <li>
              <strong>GLEIF</strong>, which manages the Global LEI System
              (GLEIS) as a separate data controller.
            </li>
          </ul>
          <p className="mb-4">
            This includes the{" "}
            <strong>
              LEI Contract Manager, LEI Requestor, and Authorised Representative
            </strong>{" "}
            details, processed under legitimate interest (
            <strong>GDPR Article 6(1)(f)</strong>) for LEI issuance, renewal,
            and business continuity.
          </p>
          <p className="mb-4">
            We do not use this information for marketing, and it is only shared
            for compliance purposes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            5. Data Storage and Security
          </h2>
          <p className="mb-4">
            We store only public company information, which is already publicly
            available. However, we implement security measures to protect all
            stored data:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>No sensitive data stored</strong> – No passwords or
              confidential user data.
            </li>
            <li>
              <strong>Limited access</strong> – Only authorized staff can access
              customer records.
            </li>
            <li>
              <strong>Secure payment processing</strong> – We do not store
              payment details on our servers.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            6. Data Retention and Deletion
          </h2>
          <p className="mb-4">
            We keep your data only as long as necessary for legal and
            operational purposes.
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border px-4 py-2">Data Type</th>
                <th className="border px-4 py-2">Retention Period</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">LEI registration records</td>
                <td className="border px-4 py-2">7 years (legal compliance)</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Payment records</td>
                <td className="border px-4 py-2">7 years (accounting laws)</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Customer support emails</td>
                <td className="border px-4 py-2">1 year</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-4">
            <strong>Data Deletion:</strong> If a client requests data deletion,
            we can remove it from our database upon request. However, company
            data and ownership details are public information and may still be
            available in official records.
          </p>
          <p className="mb-4">
            To request data deletion, contact us at{" "}
            <strong>info@leipartner.com</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            7. GDPR Rights – Your Choices
          </h2>
          <p className="mb-4">
            As an EU-based service, you have the following data rights:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Right to access</strong> – Request a copy of your data.
            </li>
            <li>
              <strong>Right to rectification</strong> – Correct incorrect data.
            </li>
            <li>
              <strong>Right to erasure</strong> – Request deletion of stored
              data (if legally possible).
            </li>
            <li>
              <strong>Right to restrict processing</strong> – Limit how we use
              your data.
            </li>
          </ul>
          <p className="mb-4">
            To exercise these rights, email us at{" "}
            <strong>info@leipartner.com</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            8. Cookies and Tracking
          </h2>
          <p className="mb-4">
            We use minimal cookies for website functionality and analytics.
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Essential cookies</strong> – Required for the website to
              function properly.
            </li>
            <li>
              <strong>Analytics cookies</strong> – Used for improving our
              services (Google Analytics).
            </li>
          </ul>
          <p className="mb-4">
            You can disable cookies in your browser settings at any time.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
          <p className="mb-4">
            For any questions regarding this Privacy Policy, contact us at:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Email:</strong> info@leipartner.com
            </li>
            <li>
              <strong>Address:</strong> Männi tee 13a, Kastre parish, Haaslava
              village, Tarturnaa, 62107, Estonia
            </li>
          </ul>
        </section>
      </div>
    </>
  ) : (
    <div className="min-h-screen"></div>
  );
}
