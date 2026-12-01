import { Bricolage_Grotesque, Hind_Vadodara } from "next/font/google";
import { LanguageProvider } from "../context/LanguageContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-display",
  display: "swap",
});

const body = Hind_Vadodara({
  subsets: ["latin", "gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "YojanaSathi | Government scheme eligibility finder",
  description:
    "Find the government schemes you can actually claim. Central and Gujarat Government schemes, in English and Gujarati.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
    >
      <body className="bg-salt font-sans text-ink min-h-dvh flex flex-col">
        <LanguageProvider>
          <a href="#main" className="fixed left-4 top-2 z-[100] -translate-y-20 rounded-control bg-haldi px-4 py-3 font-semibold text-indigo-deep focus:translate-y-0">Skip to content</a>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
