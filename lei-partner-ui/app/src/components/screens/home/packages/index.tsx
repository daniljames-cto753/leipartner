import React, {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { CategoryItemProps, CategoryProps } from "@/lib/api/category.api";
import PackageTabs from "@/components/screens/home/packages/package-tabs";
import Button from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { clsx } from "clsx";
import { cn } from "@/lib/utils";
import { SearchItemProps } from "@/lib/api/rapidlei.api";
import { useDebounce, useOnClickOutside } from "usehooks-ts";
import { LeiFormProps } from "@/types";
import { GleifApi } from "@/lib/api/gleif.api";
import { useRouter } from "next/router";
import { useLanguages } from "@/hooks/use-languages";


export interface PackagesProps {
  selectedCategory: CategoryProps | null;
  setSelectedCategory: Dispatch<SetStateAction<CategoryProps | null>>;
  selectedCategoryItem: CategoryItemProps | null;
  setSelectedCategoryItem: Dispatch<SetStateAction<CategoryItemProps | null>>;
  data: CategoryProps[];
  setLeiFormOpen: Dispatch<SetStateAction<LeiFormProps>>;
}

const Packages: FC<PackagesProps> = ({
  selectedCategory,
  setSelectedCategoryItem,
  setSelectedCategory,
  selectedCategoryItem,
  data,
  setLeiFormOpen,
}) => {
  const { locale } = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [companyName, setCompanyName] = useState<string>("");
  const { global } = useLanguages();
  const debounceValue = useDebounce(companyName, 300);
  const boxRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(boxRef, () => {
    setCompanies([]);
  });
  const [companies, setCompanies] = useState<SearchItemProps[]>([]);
  useEffect(() => {
    if (debounceValue?.length > 1) {
      setLoading(true);
      GleifApi.globalCompanySearch(
        debounceValue,
        locale?.split("-")[1].toUpperCase() ?? "GB"
      )
        .then((res) => {
          console.log(res);
          console.log(global);
          setCompanies(
            // global
            //   ? 
            res.data.map((company) => ({
                  companyId: company.company_id,
                  // @ts-ignore
                  companyName: company.attributes.value,
                  companyNumber: company.reg_code,
                  legalJurisdiction:
                    locale?.split("-")[1].toUpperCase() ?? "GB",
                }))
          );
        })
        .catch((e) => {
          console.log(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [debounceValue]);

  // useEffect(() => {
  //   if (selectedCategory) {
  //     setSelectedCategoryItem(selectedCategory.items[0]);
  //     setLeiFormOpen({
  //       isOpen: true,
  //       data: null,
  //       type: "new",
  //     });
  //   }
  // }, [selectedCategory]);

  const { t } = useTranslation();
  return (
    <div>
      <PackageTabs
        data={data || []}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setSelectedCategoryItem={setSelectedCategoryItem}
      />
      <div
        className={
          "bg-white min-[1200px]:py-[68px] rounded-b-[20px] flex max-[1200px]:flex-col"
        }
      >
        {selectedCategory?.items.map((item) => {
          if (selectedCategory?.locales[0].name === "transferLei") {
            return (
              <div
                key={item.id}
                className={"px-10 w-full max-[1200px]:py-[50px]"}
              >
                <h3 className={"mb-7 text-[20px]"}>
                  {t("enter")}{" "}
                  <span className={"text-primary"}>
                    {t("companyNameOrLeiCode")}
                  </span>{" "}
                </h3>
                <p className={"text-[#AAAAAA] mb-7"}>
                  {t("preFilledWithYourCompany")}
                </p>
                <div className={"relative"} ref={boxRef}>
                  <div className={"relative"}>
                    <input
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={
                        "border border-borderGray w-full px-6 rounded-[12px] outline-none trans hover:border-primary hover:ring-4 hover:ring-opacity-40 hover:ring-primary h-16  focus:border-primary focus:ring-4 focus:ring-opacity-40 focus:ring-primary"
                      }
                      placeholder={t("companyName")}
                    />
                    {loading && (
                      <div className={"absolute right-5 top-4"}>
                        <div role="status">
                          <svg
                            aria-hidden="true"
                            className={cn(
                              "w-8 h-8 text-gray-300 animate-spin dark:text-white fill-primary"
                            )}
                            viewBox="0 0 100 101"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                              fill="currentColor"
                            />
                            <path
                              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                              fill="currentFill"
                            />
                          </svg>
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    )}
                  </div>
                  {companies?.length > 0 && (
                    <div
                      className={
                        "absolute mt-3 flex flex-col  bg-white border border-borderGray rounded-[12px] w-full z-[200] p-5 max-h-[300px] overflow-y-auto gap-5 font-medium"
                      }
                    >
                      {companies.map((company) => (
                        <button
                          onClick={() => {
                            company?.leiNumber
                              ? GleifApi.getById(company.leiNumber).then(
                                  (res2) =>
                                    setLeiFormOpen({
                                      type: "transfer",
                                      data: {
                                        ...company,
                                        leiNumber: company.leiNumber,
                                        legalJurisdiction:
                                          res2.data.data.attributes.entity
                                            .jurisdiction,
                                      },
                                      isOpen: true,
                                    })
                                )
                              : GleifApi.search(
                                  company.companyName,
                                  locale?.split("-")[1] as string
                                )
                                  .then((res) => {
                                    // res.data?.length && setInitialData(res.data[0]);
                                    res.data?.length &&
                                      GleifApi.getById(res.data[0].lei)
                                        .then((res2) =>
                                          setLeiFormOpen({
                                            type: "transfer",
                                            data: {
                                              ...company,
                                              leiNumber: res.data[0].lei,
                                              legalJurisdiction:
                                                res2.data.data.attributes.entity
                                                  .jurisdiction,
                                            },
                                            isOpen: true,
                                          })
                                        )
                                        .catch();
                                  })
                                  .catch();

                            setCompanies([]);
                            setCompanyName("");
                          }}
                          key={company.companyId}
                          className={
                            "text-left trans hover:text-primary outline-none focus:text-primary"
                          }
                        >
                          {company.companyName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          } else {
            return (
              <div
                className={
                  "px-10 w-full min-[1200px]:border-r min-[1200px]:border-r-[#D9D9D9] last:border-none max-[1200px]:border-b max-[1200px]:border-b-[#D9D9D9] max-[1200px]:py-10"
                }
                key={item.id}
              >
                <div className={"flex justify-between items-start w-full"}>
                  <h3
                    className={
                      "min-[900px]:text-28 sm:text-[24px] text-[20px] text-dark font-normal leading-[33.5px] h-[21px]"
                    }
                  >
                    {item.duration}{" "}
                    {item.duration === 1 ? t("year") : t("years")}
                  </h3>
                  <div className={"flex flex-col gap-2"}>
                    <div
                      className={
                        "bg-dark text-white py-2 px-3 rounded-[12px] font-medium h-7 flex items-center"
                      }
                    >
                      {t("chooseAPrise")}
                    </div>
                    {item.isBestSeller && (
                      <div
                        className={
                          "bg-primary text-white py-2 px-3 rounded-[12px] font-medium h-7 flex items-center"
                        }
                      >
                        {t("bestProposition")}
                      </div>
                    )}
                  </div>
                </div>

                <p
                  className={clsx(
                    "font-medium text-[16px] sm:text-20 text-dark   mb-2 sm:mb-4 leading-6 h-[15px] ",
                    item.isBestSeller ? "mt-[-3px]" : "mt-6 sm:mt-[33px]"
                  )}
                >
                  <span className={"text-primary"}>{item.priceByYear} €</span> /{" "}
                  {t("perYear")}
                </p>
                <p
                  className={
                    "text-[#AAAAAA] font-medium mb-[60px] leading-5 max-sm:text-[14px] h-3"
                  }
                >
                  {t("total")} {item.totalPrice} €
                </p>
                <Button
                  label={t("chooseService")}
                  className={"w-[206px]"}
                  onClick={() => {
                    setLeiFormOpen({
                      isOpen: true,
                      data: null,
                      type: "new",
                    });
                    setSelectedCategoryItem(item);
                  }}
                />
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default Packages;
