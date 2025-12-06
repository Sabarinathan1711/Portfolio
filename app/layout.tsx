import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Sabarinathan A - Portfolio",
  description: "Aspiring IT Developer | DSA in Java | Cloud & Web Technologies Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider>
          <ScrollProgress />
          <ScrollToTop />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

