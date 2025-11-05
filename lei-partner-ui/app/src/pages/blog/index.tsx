import { useLanguages } from "@/hooks/use-languages";
import { useTranslation } from "@/hooks/use-translation";
import { useGetBlogsQuery } from "@/lib/api/queries";
import Head from "next/head";
import Link from "next/link";
import React, { FC, useEffect } from "react";

interface BlogPageProps {}

const BlogItem = ({ blog }: { blog: any }) => {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className={
        " w-full flex flex-col justify-center group bg-white text-dark hover:!text-white hover:bg-primary pl-[52px] py-[74px] mb:py-[149.5px] trans"
      }
    >
      <p className={" font-semibold mb-[18px] "}>
        {new Date(blog.createdAt).toLocaleDateString()}
      </p>
      <h3
        className={
          "underline underline-offset-4 font-medium text-24 mb-[30px] leading-[28px] line-clamp-2"
        }
      >
        {blog.locales[0].title}
      </h3>
      <p
        className={
          "max-w-[370px] leading-[21px] overflow-x-hidden line-clamp-3"
        }
      >
        {blog.locales[0].text
          .replaceAll("<p></p>", " ")
          .replace(/<[^>]+>/g, "")}
      </p>
    </Link>
  );
};

const BlogsPage: FC<BlogPageProps> = () => {
  const { selectedLanguage } = useLanguages();
  const { t } = useTranslation();
  const { data, refetch } = useGetBlogsQuery(selectedLanguage);

  useEffect(() => {
    if (!!data) {
      refetch();
    }
  }, [selectedLanguage]);

  return (
    <>
      <Head>
        <title>{t("blog")}</title>
      </Head>
      <div className="box flex flex-col gap-20 justify-center mt-20 mb-[200px]">
        <Link
          href={"/"}
          className="flex gap-2 text-[20px] text-dark font-normal leading-[24px] h-[15px]"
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
        <div className="grid grid-cols-1 gap-px bg-borderGray mb:grid-cols-2 main:grid-cols-3">
          {data?.data?.map((blog: any, key: number) => (
            <BlogItem key={key} blog={blog} />
          ))}
        </div>
        <div className="border-b-[2px] border-dark self-center text-dark text-[20px] pb-0.5">
          {t("moreArticles")}
        </div>
      </div>
    </>
  );
};

export default BlogsPage;
