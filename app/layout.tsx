import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { cn } from "@/lib/utils";
import { inter } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { default: "E-kimina", template: "%s · E-kimina" },
  description: "Save, borrow and keep your ikimina's books together.",
  applicationName: "E-kimina",
  appleWebApp: { capable: true, title: "E-kimina", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png", icon: [{ url: "/icons/icon-192.png", sizes: "192x192" }] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#005840",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", inter.variable, "font-sans")}
    >
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
