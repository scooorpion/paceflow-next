
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageContext";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pace Flow - Master Your Wealth Pace",
  description: "A simple yet powerful expense tracker with smart daily budgeting. Offline, privacy-first, and designed for your rhythm. iOS 17+.",
  metadataBase: new URL('https://paceflow.app'),
  openGraph: {
    title: 'Pace Flow - Master Your Wealth Pace',
    description: 'Smart daily budgeting. Offline & Privacy-first.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-black text-slate-900 dark:text-white antialiased transition-colors duration-200`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Navbar />
            <main>{children}</main>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
