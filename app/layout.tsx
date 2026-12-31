import type { Metadata } from "next";
import { Dela_Gothic_One, Geist } from "next/font/google";
import Footer from "./_components/footer";
import { Toaster } from "./_components/ui/sonner";
import AuthProvider from "./_providers/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const dela = Dela_Gothic_One({
  variable: "--font-dela",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://japabarbershop.vercel.app"),
  title: { default: "Japa Barbershop", template: "%s | Japa Barbershop" },
  description: "Encontre uma barbearia e agende seu horário online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${geistSans.variable} ${dela.variable}`}
    >
      <body className="font-sans antialiased">
        <AuthProvider>
          <div className="flex min-h-dvh flex-col">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </AuthProvider>
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
