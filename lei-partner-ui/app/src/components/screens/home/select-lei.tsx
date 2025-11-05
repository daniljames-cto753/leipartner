import React, { Dispatch, FC, SetStateAction } from "react";
import Packages from "@/components/screens/home/packages";
import { CategoryItemProps, CategoryProps } from "@/lib/api/category.api";
import { useTranslation } from "@/hooks/use-translation";
import { LeiFormProps } from "@/types";

export interface SelectLeiProps {
  selectedCategory: CategoryProps | null;
  setSelectedCategory: Dispatch<SetStateAction<CategoryProps | null>>;
  selectedCategoryItem: CategoryItemProps | null;
  setSelectedCategoryItem: Dispatch<SetStateAction<CategoryItemProps | null>>;
  data: CategoryProps[];
  setLeiFormOpen: Dispatch<SetStateAction<LeiFormProps>>;
}

const SelectLei: FC<SelectLeiProps> = ({
  selectedCategory,
  setSelectedCategory,
  setSelectedCategoryItem,
  selectedCategoryItem,
  data,
  setLeiFormOpen,
}) => {
  const { t } = useTranslation();
  return (
    <div
      className={"py-[100px] min-[800px]:py-[200px] bg-primary"}
      id={"price"}
    >
      <div className={"box"}>
        <h2
          className={
            "font-bold text-40 text-white mb-[60px] uppercase leading-[44px]"
          }
        >
          {t("selectYourLeiSolutionTitleLeft")}
          <br />
          <span className={"font-plusJakartaSans text-dark"}>
            {t("selectYourLeiSolutionTitleRight")}
          </span>
        </h2>
        <Packages
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedCategoryItem={selectedCategoryItem}
          setSelectedCategoryItem={setSelectedCategoryItem}
          data={data}
          setLeiFormOpen={setLeiFormOpen}
        />
      </div>
    </div>
  );
};

export default SelectLei;
