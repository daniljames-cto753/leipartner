import React, { FC, ReactNode } from "react";
import { inter } from "@/components/fonts";
import Header from "@/components/layout/ui/header";
import Footer from "@/components/layout/ui/footer";
import { plusJakartaSans } from "@/components/fonts/plus_jakarta_sans";

export interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <main className={`${inter.variable} ${plusJakartaSans.variable} `}>
      <div className={"min-h-[calc(100vh-371px)]"}>
        <Header />
        {children}
      </div>

      <Footer />
    </main>
  );
};

export default Layout;
