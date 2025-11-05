import React, { FC, useEffect, useState } from "react";
import { Icons } from "@/components/icons";
import { useDebounce, useLockedBody, useOnClickOutside } from "usehooks-ts";
import { GleifApi, GleifSearchItemProps } from "@/lib/api/gleif.api";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";
import { useRouter } from "next/router";
import Loader from '@/components/loader/Loader'

export interface SearchPopupProps {
  close(): void;
}

const SearchPopup: FC<SearchPopupProps> = ({ close }) => {
  const { t } = useTranslation();
  const { locale } = useRouter();
  useLockedBody(true, "root");
  const [search, setSearch] = useState<string>("");
  const debounceValue = useDebounce(search, 300);
  const [items, setItems] = useState<GleifSearchItemProps[]>([]);
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (debounceValue.length > 0) {
      setLoading(true); // start spinner before API call
      GleifApi.search(debounceValue, locale?.split("-")[1] as string)
        .then((res) => {
          setItems(res.data);
        })
        .finally(() => {
          setLoading(false); // stop spinner when API finishes
        });
    } else {
      setItems([]);
    }
  }, [debounceValue, locale]);


  useEffect(() => {
    if (debounceValue.length > 0) {
      GleifApi.search(debounceValue, locale?.split("-")[1] as string).then((res) => {
        setItems(res.data);
      });
    } else {
      setItems([]);
    }
  }, [debounceValue]);

  return (
    <div className={"fixed w-full h-full top-0 left-0 bg-primary z-[200]"}>
      <button
        onClick={close}
        className={
          "w-12 h-12 flex items-center justify-center rounded-full z-[50] bg-white absolute min-[1100px]:right-[60px] top-[60px]  right-4"
        }
      >
        <Icons.Cross />
      </button>
      <div
        className={"relative max-w-[1080px] h-max min-[1100px]:mx-auto mx-4  "}
      >
        <div className={"mt-[230px]"}>
          {items.length > 0 && (
            <div className={"flex justify-end mb-5 absolute -top-9 right-0"}>
              <button
                onClick={() => {
                  setSearch("");
                  setItems([]);
                }}
                className={
                  " font-medium  text-white leading-[22.4px] outline-none trans  "
                }
              >
                {t("clean")}
              </button>
            </div>
          )}
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white w-full h-[60px] min-[1100px]:h-[72px] rounded-[12px] outline-none px-8 pr-12 font-medium"
              placeholder={t("searchPlaceholder")}
            />

            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Loader />
              </div>
            )}
          </div>

          <div
            className={
              "mt-5 bg-white rounded-[12px] max-h-[525px] overflow-y-auto "
            }
          >
            {items.map((item) => (
              <Link
                href={`/company/${item.lei}`}
                onClick={() => {
                  close();
                }}
                key={item.name}
                className={
                  "flex justify-between items-center py-7 px-5 border-b border-b-[#D7D7D7] cursor-pointer trans hover:bg-[#F8F8F8] max-mb:flex-col"
                }
              >
                <div
                  className={"flex items-center gap-6 w-[300px] max-mb:hidden "}
                >
                  <Icons.EstonianFlag className={""} />
                  <div>
                    <p className={"medium"}>{item.name}</p>
                  </div>
                </div>
                <p className={"font-medium max-mb:hidden"}>{item.lei}</p>
                <div
                  className={
                    "flex items-center gap-1.5 font-medium text-right max-mb:hidden"
                  }
                >
                  <p
                    className={cn(
                      item.registration.status === "ISSUED" && "text-[#01AC6A]",
                      item.registration.status === "LAPSED" && "text-[#FF3F3F]",
                    )}
                  >
                    {t("leiCodeIsActive")}
                  </p>
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full",
                      item.registration.status === "ISSUED" && "bg-[#01AC6A]",
                      item.registration.status === "LAPSED" && "bg-[#FF3F3F]",
                    )}
                  ></div>
                </div>
                <div className={"mb:hidden w-full flex justify-between"}>
                  <div>
                    <p>{item.name}</p>
                    <p>{item.lei}</p>
                  </div>
                  <div
                    className={
                      "flex items-center gap-1.5 font-medium text-right self-end"
                    }
                  >
                    <p
                      className={cn(
                        item.registration.status === "ISSUED" &&
                        "text-[#01AC6A]",
                        item.registration.status === "LAPSED" &&
                        "text-[#FF3F3F]",
                      )}
                    >
                      {item.registration.status === "LAPSED" && t("lapsed")}
                      {item.registration.status === "ISSUED" && t("issued")}
                    </p>
                    <div
                      className={cn(
                        "w-2 h-2 rounded-full",
                        item.registration.status === "ISSUED" && "bg-[#01AC6A]",
                        item.registration.status === "LAPSED" && "bg-[#FF3F3F]",
                      )}
                    ></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPopup;
