import type { Metadata } from "next";
import { bungee, bungeeInline, barlow, cormorant } from "@/lib/fonts";
import { ShopShell } from "@/components/layout/ShopShell";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIENNA | Women's Fashion Boutique UK",
  description: "Discover SIENNA — curated women's fashion. Dresses, tops, bags and accessories crafted to last. Free UK delivery. Wear your story.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bungee.variable} ${bungeeInline.variable} ${barlow.variable} ${cormorant.variable} antialiased overflow-x-hidden`}
    >
      <body className="min-h-screen flex flex-col bg-cream text-black font-barlow overflow-x-hidden">
        <AuthProvider>
          <ShopShell>{children}</ShopShell>
        </AuthProvider>
        <ScrollToTop />
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
