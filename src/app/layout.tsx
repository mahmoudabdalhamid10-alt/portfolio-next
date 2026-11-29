import type { Metadata, Viewport } from "next";
import { Playfair_Display, JetBrains_Mono, Plus_Jakarta_Sans, Cairo } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LangProvider } from "@/lib/lang";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-arabic" });

export const viewport: Viewport = {
  themeColor: "#FAF9F1",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Mahmoud Abdel Hamid | AI & Data Science",
    template: "%s | Mahmoud Abdel Hamid",
  },
  description:
    "AI and Data Science student turning raw data into working machine-learning products with Python, scikit-learn and FastAPI.",
  keywords: ["Mahmoud Abdel Hamid", "Data Science", "Machine Learning", "Python", "scikit-learn", "FastAPI", "Portfolio"],
  authors: [{ name: "Mahmoud Abdel Hamid", url: "https://github.com/mahmoudabdalhamid10-alt" }],
  creator: "Mahmoud Abdel Hamid",
  openGraph: {
    type: "website",
    title: "Mahmoud Abdel Hamid | AI & Data Science",
    description: "Turning raw data into working machine-learning products.",
    siteName: "Mahmoud Abdel Hamid",
  },
  robots: { index: true, follow: true },
};

// Applied before first paint so a saved Arabic choice does not flash English or LTR.
const langBootstrap = `(function(){try{var l=localStorage.getItem("mahmoud-portfolio-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${playfair.variable} ${jetbrains.variable} ${jakarta.variable} ${cairo.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootstrap }} />
      </head>
      <body className="bg-[#FAF9F1] text-[#141414] antialiased selection:bg-[#CA484A] selection:text-white">
        <LangProvider>
          <Navbar />
          {children}
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
