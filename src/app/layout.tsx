import type { Metadata } from "next";
import { bungee, bungeeInline, barlow } from "@/lib/fonts";
import { ShopShell } from "@/components/layout/ShopShell";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Phone Shop | Premium Tech & Gadgets UK",
  description: "Top prices on phones, MacBooks, laptops and gadgets. Quality-checked devices, 12-month warranty, free next-day UK delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bungee.variable} ${bungeeInline.variable} ${barlow.variable} antialiased overflow-x-hidden`}
    >
      <body className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#0D0D0D] font-barlow overflow-x-hidden">
        <AuthProvider>
          <ShopShell>{children}</ShopShell>
        </AuthProvider>
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
