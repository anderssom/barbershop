import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Footer from "./_components/footer";
import { Toaster } from "./_components/ui/sonner";
import AuthProvider from "./_providers/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "FSW Barber", template: "%s | FSW Barber" },
  description: "Encontre uma barbearia e agende seu horário online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`dark ${geistSans.variable}`}>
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
