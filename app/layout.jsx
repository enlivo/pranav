import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Header from "@/components/Header";
import WhereNextFooter from "@/components/sections/WhereNextFooter";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  title: "Pranav Foundation — Create Difference for Betterment",
  description:
    "Pranav Foundation is a Bengaluru-based charitable trust working in health, education, environment and culture to create lasting change for communities across Karnataka.",
  // Preview deployment only — remove at launch so the site can be indexed.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${figtree.variable} ${fraunces.variable}`}>
      <body>
        <SmoothScrollProvider>
          <Header />
          <main>{children}</main>
          <WhereNextFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
