import { Logo } from "@/assets/icons";
import Actions from "@/components/layout/ui/header/ui/actions";
import Navigation from "./ui/navigation";
import Link from "next/link";
import { FC, useState } from "react";
import ResponsiveMenu from "@/components/layout/ui/responsive-menu";
import { useRouter } from "next/router";

export interface HeaderProps {}

const Header: FC<HeaderProps> = () => {
  const [responsiveMenuIsOpen, setResponsiveMenuOpen] =
    useState<boolean>(false);

  const router = useRouter();

  return (
    <>
      <div className={"w-full sticky  top-0 bg-white z-[200]"}>
        <div
          className={
            "box flex max-main:py-[30px]   main:h-[120px] main:border-b border-b-[#D9D9D9] w-full gap-6 justify-between items-center"
          }
        >
          {responsiveMenuIsOpen && (
            <ResponsiveMenu close={() => setResponsiveMenuOpen(false)} />
          )}
          <Link href={"/"}>
            <Logo className={"w-[172px] main:w-[190px] mainA:w-[220px]"} />
          </Link>
          {router.route === "/" ? <Navigation /> : null}
          <Actions setResponsiveMenuOpen={setResponsiveMenuOpen} />
        </div>
      </div>
    </>
  );
};

export default Header;
