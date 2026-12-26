"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  return (
    <>
      {!isLoginPage && <Navbar />}
      {isLoginPage ? children : <main>{children}</main>}
      {!isLoginPage && <Footer />}
    </>
  );
}
