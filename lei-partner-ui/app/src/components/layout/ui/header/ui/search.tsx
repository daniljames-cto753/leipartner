import React, { FC, useState } from "react";
import { Icons } from "@/components/icons";
import SearchPopup from "@/components/layout/ui/header/ui/search-popup";
import { useTranslation } from "@/hooks/use-translation";

export interface SearchProps {}

const Search: FC<SearchProps> = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState<boolean>(false);
  return (
    <>
      {open && <SearchPopup close={() => setOpen(false)} />}
      <button
        onClick={() => setOpen((prevState) => !prevState)}
        className={
          "flex w-full min-w-max max-w-[280px] gap-1 items-center text-white  max-[1100px]:h-12 max-[1100px]:w-12   h-14 justify-center rounded-full min-[1100px]:py-5 min-[1100px]:px-11 min-[1100px]:bg-dark bg-primary trans hover:bg-primary"
        }
      >
        <p className={"font-medium max-[1100px]:hidden"}>
          {t("checkYourCompany")}
        </p>
        <Icons.Search />
      </button>
    </>
  );
};

export default Search;
