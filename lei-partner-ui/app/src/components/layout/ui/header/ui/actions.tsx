import React, { Dispatch, FC, SetStateAction } from "react";
import Search from "@/components/layout/ui/header/ui/search";
import Country from "@/components/layout/ui/header/ui/country";
import { Icons } from "@/components/icons";

export interface ActionsProps {
  setResponsiveMenuOpen: Dispatch<SetStateAction<boolean>>;
}

const Actions: FC<ActionsProps> = ({ setResponsiveMenuOpen }) => {
  return (
    <div className={"flex gap-3 min-[1100px]:gap-[41px] items-center"}>
      <Search />
      <Country />
      <Icons.BurgerMenu
        onClick={() => {
          setResponsiveMenuOpen(true);
        }}
        className={"min-[1100px]:hidden"}
      />
    </div>
  );
};

export default Actions;
