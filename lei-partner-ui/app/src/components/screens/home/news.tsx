import React, { FC, useEffect } from "react";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { useTranslation } from "@/hooks/use-translation";
import { useGetBlogsQuery } from "@/lib/api/queries";
import { useLanguages } from "@/hooks/use-languages";
export interface NewsProps {}
export type NewsItemProps = {
  title: string;
  description: string;
  date: string;
};
const News: FC<NewsProps> = () => {
  const { t } = useTranslation();
  const { selectedLanguage } = useLanguages();
  const { data: newsItems, refetch } = useGetBlogsQuery(selectedLanguage);

  useEffect(() => {
    if (!!newsItems) {
      refetch();
    }
  }, [selectedLanguage]);

  const swiperRef = React.useRef<null | SwiperRef>(null);

  const nextSlide = () => {
    swiperRef.current!.swiper.slideNext();
  };

  const prevSlide = () => {
    swiperRef.current!.swiper.slidePrev();
  };

  return (
    <div className={"py-[100px] sm:py-[200px] bg-[#F8F8F8] "} id={"blog"}>
      <div className={"box"}>
        <div className={""}>
          <div className={"flex justify-between items-center"}>
            <h2
              className={
                "text-40 leading-[44px] font-bold text-primary uppercase"
              }
            >
              {t("newsTitleLeft")}{" "}
              <span className={"text-dark font-plusJakartaSans"}>
                {" "}
                {t("newsTitleRight")}
              </span>
            </h2>
            {/* <div className={"flex gap-3 max-sm:hidden"}>
              <div
                onClick={prevSlide}
                className={
                  "h-[52px] w-[52px] bg-dark hover:bg-primary flex justify-center items-center rounded-full trans cursor-pointer"
                }
              >
                <Icons.ChevronDown
                  className={" h-2.5 [&>path]:stroke-white rotate-90 "}
                />
              </div>
              <div
                onClick={nextSlide}
                className={
                  "h-[52px] w-[52px] bg-dark hover:bg-primary flex justify-center items-center rounded-full trans cursor-pointer"
                }
              >
                <Icons.ChevronDown
                  className={" h-2.5 [&>path]:stroke-white -rotate-90 "}
                />
              </div>
            </div> */}
            <Link
              href={"/blog"}
              className="border-b border-dark self-center text-dark text-[20px]"
            >
              {t("allPosts")}
            </Link>
          </div>

          <div className={"rounded-full mt-20"}>
            <Swiper
              ref={swiperRef}
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              style={{
                borderRadius: "20px",
              }}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                1100: {
                  slidesPerView: 3,
                },
                900: {
                  slidesPerView: 2,
                },
              }}
            >
              {newsItems &&
                newsItems.data
                  ?.sort(
                    (a: any, b: any) =>
                      new Date(b.createdAt).getTime() -
                      new Date(a.createdAt).getTime()
                  )
                  .map((newsItem: any, i: number) => (
                    <SwiperSlide key={i}>
                      <Link
                        href={`/blog/${newsItem?.slug}`}
                        className={
                          " h-[400px] w-full flex flex-col justify-center group bg-white text-dark hover:!text-white hover:bg-primary border-r border-[#D7D7D7] px-[52px] trans"
                        }
                      >
                        <p className={" font-semibold mb-7 "}>
                          {new Date(newsItem?.createdAt).toLocaleDateString()}
                        </p>
                        <h3
                          className={
                            "underline underline-offset-4 font-medium text-24 mb-10 line-clamp-2"
                          }
                        >
                          {newsItem?.locales?.[0].title}
                        </h3>
                        <p className={"max-w-[370px] line-clamp-3"}>
                          {newsItem?.locales?.[0].text
                            .replaceAll("<p></p>", " ")
                            .replace(/<[^>]+>/g, "")}
                        </p>
                      </Link>
                    </SwiperSlide>
                  ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
