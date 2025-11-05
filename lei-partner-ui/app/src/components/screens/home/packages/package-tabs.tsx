import React, { Dispatch, FC, SetStateAction } from "react";
import { CategoryItemProps, CategoryProps } from "@/lib/api/category.api";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";

export interface PackageTabsProps {
  data: CategoryProps[];
  selectedCategory: CategoryProps | null;
  setSelectedCategory: Dispatch<SetStateAction<CategoryProps | null>>;
  setSelectedCategoryItem: React.Dispatch<
    React.SetStateAction<CategoryItemProps | null>
  >;
}

const order = ["newLei", "renewLei", "transferLei"];

const PackageTabs: FC<PackageTabsProps> = ({
  data,
  selectedCategory,
  setSelectedCategory,
  setSelectedCategoryItem,
}) => {
  const { t } = useTranslation();

  function sortPackages(data: any) {
    return data.sort((a: any, b: any) => {
      const nameA = a.locales[0].name;
      const nameB = b.locales[0].name;
      return order.indexOf(nameA) - order.indexOf(nameB);
    });
  }
  
  return (
    <div className={"flex overflow-x-auto"}>
      {sortPackages(data).map((category: any) => (
        <div
          className={cn(
            "min-[900px]:h-[100px] h-[60px]   text-[14px] sm:text-[18px] min-w-[200px] mb:text-[20px] font-medium  w-full rounded-t-[20px] flex items-center justify-center cursor-pointer trans",
            selectedCategory?.id === category.id
              ? "bg-white text-dark"
              : "bg-dark text-white"
          )}
          onClick={() => {
            setSelectedCategory(category);
          }}
          key={category.id}
        >
          {t(category.locales[0].name)}
        </div>
      ))}
    </div>
  );
};

export default PackageTabs;
