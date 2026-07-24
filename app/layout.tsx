import type { Metadata } from "next";
import { Geist, Geist_Mono, Vazirmatn } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "../components/context/LanguageContext";
import { Header } from "../components/layout/Header";
import { DarkModeRays } from "../components/ui/DarkModeRays";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vahid Goudini | AI Automation & Growth Specialist",
  description: "وبسایت شخصی وحید گودینی، متخصص ارشد هوش مصنوعی، اتوماسیون کسب‌وکار و زیرساخت.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${vazirmatn.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LanguageProvider>
            {/* کانتینر اصلی با رنگ پس‌زمینه */}
            <div className="relative min-h-screen bg-white dark:bg-[#0a0a0a]">
              
              {/* افکت نورانی (در لایه 0) */}
              <DarkModeRays />
              
              {/* هدر (در لایه 50) */}
              <Header />
              
              {/* محتوای سایت (در لایه 10 تا روی نور قرار گیرد) */}
              <div className="relative z-10">
                {children}
              </div>

            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}