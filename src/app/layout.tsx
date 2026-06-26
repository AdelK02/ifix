import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "IFIX | Premium Electronics Reseller & Service Centers",
  description: "Experience high-end consumer electronic sales and authorized diagnostics. Certified repairs and premium retail for Smart TVs and Washing Machines in Kozhikode.",
  keywords: "IFIX Kozhikode, Calicut electronics, premium electronics reseller, TV repair Kozhikode, washing machine repair Calicut, Sony Bravia, Bosch India, LG webOS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
