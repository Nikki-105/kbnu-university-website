import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import { university } from "@/lib/siteData";

export const metadata = {
  title: `${university.name} (${university.shortName}) | Flagship Minority University, Kalaburagi`,
  description: "Khaja Bandanawaz University (KBNU) in Kalaburagi, Karnataka. Premier programs across Medical Sciences, Engineering, Law, Nursing, Sciences, Education, Humanities & Languages.",
  keywords: ["KBNU", "Khaja Bandanawaz University", "Kalaburagi University", "Medical College Gulbarga", "Engineering College Karnataka", "Admissions 2026"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F6F2E7] text-[#121C18] antialiased selection:bg-[#C9962C] selection:text-[#062A27]">
        <ScrollProgress />
        <CursorGlow />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#C9962C] focus:text-[#062A27] focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold focus:shadow-xl"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
