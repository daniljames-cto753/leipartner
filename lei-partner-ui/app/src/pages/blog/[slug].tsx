import { useGetBlogQuery } from "@/lib/api/queries";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { FC, useEffect, useState } from "react";
import parse from "html-react-parser";
import { useLanguages } from "@/hooks/use-languages";
import { useTranslation } from "@/hooks/use-translation";
import Head from "next/head";
import { usePathname } from "next/navigation";

interface BlogPageProps {}

const BlogPage: FC<BlogPageProps> = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const [fetchData, setFetchData] = useState<any>(null);
  const { selectedLanguage } = useLanguages();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://leipartner.com";

  const { data, isLoading, refetch } = useGetBlogQuery({
    slug: router.query.slug as string,
    lang: selectedLanguage,
  });

  useEffect(() => {
    if (data) {
      setFetchData(data?.data.locales[0]);
    }
  }, [data]);

  useEffect(() => {
    if (!!data) {
      refetch();
    }
  }, [selectedLanguage]);

  return (
    <>
      <Head>
        <title>{fetchData?.metaTitle || fetchData?.title}</title>
        <meta
          name="description"
          content={
            fetchData?.metaDescription ||
            fetchData?.text
              ?.replace(/<\/?[^>]+(>|$)/g, "")
              .replace(/\s+/g, " ")
              .trim()
          }
        />
        <meta name="title" content={fetchData?.metaTitle || fetchData?.title} />

        <meta
          name="description"
          content={fetchData?.metaDescription || fetchData?.text}
        />

        {/* Open Graph Meta Tags for Social Sharing */}
        <meta
          property="og:title"
          content={fetchData?.metaTitle || fetchData?.title}
        />
        <meta
          property="og:description"
          content={fetchData?.metaDescription || fetchData?.text}
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:url"
          content={`${baseUrl}/${router.locale}/blog/${data?.data?.slug}`}
        />
        <meta
          property="og:locale"
          content={(selectedLanguage as string)?.toLowerCase()}
        />

        {/* Twitter Meta Tags for Twitter Sharing */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={fetchData?.metaTitle || fetchData?.title}
        />
        <meta
          name="twitter:description"
          content={fetchData?.metaDescription || fetchData?.text}
        />

        {/* Canonical Tag */}
        <link
          rel="canonical"
          href={`${baseUrl}/${router.locale}/blog/${data?.data?.slug}`}
        />

        {/* Structured Data (JSON-LD) for Rich Snippets */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "fetchDataArticle",
            headline: fetchData?.metaTitle || fetchData?.title,
            description: fetchData?.metaDescription || fetchData?.text,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${baseUrl}/${router.locale}/blog/${data?.data?.slug}`,
            },
            inLanguage: (selectedLanguage as string)?.toLowerCase(),
          })}
        </script>
      </Head>
      <div className="box mt-4 sm:mt-20 pb-20 sm:pb-[200px] grid grid-cols-1 mb:grid-cols-3">
        <Link
          href={"/"}
          className="flex gap-2 text-16 mb:text-20 text-dark font-normal leading-[24px] h-[15px] mb-[20px]"
        >
          <svg
            width="9"
            height="18"
            viewBox="0 0 9 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mt-0.5"
          >
            <path d="M8 17L2 9L8 1" stroke="#323232" strokeWidth="2" />
          </svg>
          <div>{t("backToHome")}</div>
        </Link>

        {!isLoading && !!fetchData && (
          <div className="tiptap">
            <div className="text-16 font-normal">
              {new Date(data?.data.createdAt as string).toDateString()}
            </div>
            <h1 className="text-40 font-bold leading-7.5 !mt-2 sm:mt-14 mb-10 sm:mb-20">
              {fetchData?.title}
            </h1>
            <div className="mb-10 sm:mb-20">{parse(fetchData?.text)}</div>
          </div>
        )}
      </div>
    </>
  );
};

export default BlogPage;
