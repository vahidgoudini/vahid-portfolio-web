import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { Providers } from "../components/Providers";
import { AppHeader } from "../components/layout/AppHeader";
import { AppFooter } from "../components/layout/AppFooter"; // اضافه شد
import { DarkModeRays } from "../components/ui/DarkModeRays";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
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
      <head>
        <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
      </head>
      <body className={`${vazirmatn.className} antialiased`}>
        <Providers>
          <div className="relative min-h-screen bg-white dark:bg-[#0a0a0a]">
            <DarkModeRays />
            <AppHeader />
            <div className="relative z-10">
              {children}
            </div>
            <AppFooter /> {/* اضافه شد */}
          </div>
        </Providers>
      </body>
    </html>
  );
}