import React, { FC, useEffect, useState } from "react";
import Head from "next/head";
import Hero from "@/components/screens/home/hero";
import SelectLei from "@/components/screens/home/select-lei";
import HowItWorks from "@/components/screens/home/how-it-works";
import AboutUs from "@/components/screens/home/about-us";
import Faq from "@/components/screens/home/faq";
import News from "@/components/screens/home/news";
import AboutLei from "@/components/screens/home/about-lei";
import LeiModalForm from "@/components/lei-modal-form";
import { useLanguages } from "@/hooks/use-languages";
import {
  useGetCategoriesWithItems,
  useGetLatestGleif,
} from "@/lib/api/queries";
import { CategoryItemProps, CategoryProps } from "@/lib/api/category.api";
import { LeiFormProps } from "@/types";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { saveReferral, getReferral } from "@/lib/referral";
import "@radix-ui/themes/styles.css";
import { Routes } from "@/lib/api/routes";
import { isBoolean } from "@/lib/utils";
import Script from "next/script";
import { GetServerSidePropsContext } from "next";

export interface HomePageProps {
  page: any;
}

const HomePage: FC<HomePageProps> = ({ page }) => {
  const urlParam = useSearchParams().get("url");
  const router = useRouter();
  const { selectedLanguage, setGlobal } = useLanguages();
  const { data } = useGetLatestGleif();
  const { data: categoriesWithItemsData, isLoading } =
    useGetCategoriesWithItems({
      languageCode: selectedLanguage || "EN",
      enabled: !!selectedLanguage,
    });

  useEffect(() => {
    // Fallback: capture referral from URL if cookie not present
    try {
      const currentReferral = getReferral();
      const refFromUrl = new URLSearchParams(window.location.search).get("ref");
      if (!currentReferral && refFromUrl) {
        saveReferral(refFromUrl);
        router.replace(router.pathname, undefined, { shallow: true });
      }
    } catch {}

    if (categoriesWithItemsData && categoriesWithItemsData.data.length > 0) {
      categoriesWithItemsData.data.map((category) => {
        category.items.sort((item1, item2) => item1.duration - item2.duration);
      });
      setSelectedCategory(categoriesWithItemsData.data[0]);
      setSelectedCategoryItem(categoriesWithItemsData.data[0].items[1]);
    }
  }, [categoriesWithItemsData]);
  
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryProps | null>(null);
  const [selectedCategoryItem, setSelectedCategoryItem] =
    useState<CategoryItemProps | null>(null);
  const [isLeiFormOpen, setLeiFormOpen] = useState<LeiFormProps>({
    type: "new",
    data: null,
    isOpen: false,
  });
  function getFormType(name: string) {
    if (name === "newLei") {
      return "new";
    } else if (name === "renewLei") {
      return "renew";
    } else if (name === "transferLei") {
      return "transfer";
    } else return "new";
  }

  useEffect(() => {
    // Always scroll to top on page load first
    window.scrollTo(0, 0);
    
    // Then handle URL parameter scrolling if it exists
    if (urlParam) {
      // Add a small delay to ensure the page is fully rendered
      const timer = setTimeout(() => {
        const element = document.getElementById(urlParam);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        router.replace("/", undefined, { shallow: true });
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [urlParam, router]);

  useEffect(() => {
    if (isBoolean(page)) {
      setGlobal(page);
    }
  }, [page]);

  return (
    <>
      {isLeiFormOpen.isOpen && (
        <LeiModalForm
          formType={getFormType(selectedCategory!.locales[0].name)}
          packages={selectedCategory}
          categories={categoriesWithItemsData?.data || []}
          selectedCategoryItem={selectedCategoryItem}
          leiFormData={isLeiFormOpen}
          close={() =>
            setLeiFormOpen({
              isOpen: false,
              type: "new",
              data: null,
            })
          }
        />
      )}
      <Head>
        <title>LEI Partner</title>
        <meta
          name="description"
          content={
            router.locale?.split("-")[0] === "en"
              ? "Secure your LEI Code effortlessly with LEI Partner. Quick, reliable registration and dedicated support ensure your business stays compliant and connected globally."
              : "Kiire ja turvaline võimalus registreerida või uuendada oma LEI kood. Taotluse esitamine on lihtne ning andmeid pärime äriregistrist."
          }
        />
        <meta
          name="title"
          content={
            router.locale?.split("-")[0] === "en"
              ? "Simplifying LEI registration - LEI Partner"
              : "LEI koodi registreerimine - LEI Partner"
          }
        />
        <meta
          property="og:title"
          content={
            router.locale?.split("-")[0] === "en"
              ? "Simplifying LEI registration - LEI Partner"
              : "LEI koodi registreerimine - LEI Partner"
          }
        />

        <meta
          property="og:description"
          content={
            router.locale?.split("-")[0] === "en"
              ? "Secure your LEI Code effortlessly with LEI Partner. Quick, reliable registration and dedicated support ensure your business stays compliant and connected globally."
              : "Kiire ja turvaline võimalus registreerida või uuendada oma LEI kood. Taotluse esitamine on lihtne ning andmeid pärime äriregistrist."
          }
        />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Leipartner" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:updated_time" content="2025-03-13T10:00:00Z" />
        <meta
          property="og:image"
          content="https://leipartner.com/images/social-image.jpeg"
        />
      </Head>
      {/* Google Tag Manager */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-MFKH8R6K');`,
        }}
      />
      <main>
        <Hero recentData={data?.data[0]} />
        <SelectLei
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedCategoryItem={selectedCategoryItem}
          setSelectedCategoryItem={setSelectedCategoryItem}
          data={categoriesWithItemsData?.data || []}
          setLeiFormOpen={setLeiFormOpen}
        />
        <HowItWorks />
        <AboutUs recentData={data?.data[0]} />
        <AboutLei />
        <Faq />
        <News />
      </main>
    </>
  );
};

export default HomePage;

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  const supportedCountries = [
    "ee",
    "gb",
    "ie",
    "nl",
    "dk",
    "lu",
    "ng",
    "lt",
    "mt",
    "lv",
  ];
  const { req, locale } = context;
  // Preserve and store referral cookie if present on initial request
  const ref = (context.query?.ref as string) || undefined;
  if (ref) {
    // 30 days
    const maxAge = 30 * 24 * 60 * 60;
    (context.res as any).setHeader(
      "Set-Cookie",
      `referral=${encodeURIComponent(ref)}; Max-Age=${maxAge}; Path=/; SameSite=Lax`
    );
  }

  let page = null;
  try {
    const res = await fetch(Routes.CHECK);
    page = await res.json();
  } catch (error) {
    console.error("Error fetching data from Routes.CHECK:", error);
  }

  if (locale === "default") {
    let country = "ee";
    let data;
    let ip = "";

    if (Array.isArray(req.headers["x-forwarded-for"])) {
      ip = req.headers["x-forwarded-for"][0]; // Take the first IP from the array
    } else if (typeof req.headers["x-forwarded-for"] === "string") {
      ip = req.headers["x-forwarded-for"].split(",")[0]; // Take the first IP from the string
    } else {
      ip =
        req.socket.remoteAddress === "::1"
          ? "127.0.0.1"
          : req.socket.remoteAddress || "";
    }

    try {
      const res = await fetch(`https://ipinfo.io/${ip}?token=f32040676aed1b`);
      data = await res.json();
      country = data.country?.toLowerCase() || "ee";
    } catch (error) {
      console.error("Error fetching IP data:", error);
    }
    const newLocale = supportedCountries.includes(country)
      ? `${data?.country?.toLowerCase() === "ee" ? "et" : "en"}-${country}`
      : "en-ee";

    const destination = `/${newLocale}${ref ? `?ref=${encodeURIComponent(ref)}` : ""}`;

    return {
      redirect: {
        destination,
        permanent: false,
      },
      props: { page },
    };
  }

  return { props: { page } };
};
