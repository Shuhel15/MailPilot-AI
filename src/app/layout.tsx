import type { Metadata } from "next";
import { Noto_Sans, Nunito } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import SiteChrome from "@/components/layout/SiteChrome";
import SmoothScroll from "@/components/SmoothScroll";

const noto_sans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MailPilot",
  description: "Your AI-powered email automation assistant.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${noto_sans.variable} ${nunito.variable} min-h-screen`}>
        <SmoothScroll>
        <div className="mx-auto w-full max-w-7xl px-6">
          <Providers>
            <SiteChrome>{children}</SiteChrome>
          </Providers>
        </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
