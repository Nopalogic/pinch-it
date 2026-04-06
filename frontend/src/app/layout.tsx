import type { Metadata } from "next";

import { Figtree } from "next/font/google";

import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";
import { Toaster } from "sonner";

const fontSans = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Pinch It",
    default: "Pinch It | URL Shortener App",
  },
  description: "URL Shortener App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.variable} antialiased`}>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster
          richColors
          position="top-right"
          toastOptions={{
            classNames: {
              info: "backdrop-blur-sm !border-sky-600/20 !bg-sky-200/70 dark:!bg-sky-400/10 !text-sky-500 [&_svg]:!text-sky-500 [&>*>_svg]:!text-sky-500",
              success:
                "backdrop-blur-sm !border-green-600/20 !bg-green-200/70 dark:!bg-green-400/10 !text-green-500 [&_svg]:!text-green-500 [&>*>_svg]:!text-green-500",
              warning:
                "backdrop-blur-sm !border-amber-600/20 !bg-amber-200/70 dark:!bg-amber-400/10 !text-amber-500 [&_svg]:!text-amber-500 [&>*>_svg]:!text-amber-500",
              error:
                "backdrop-blur-sm !border-red-600/20 !bg-red-200/70 dark:!bg-red-400/10 !text-red-500 [&_svg]:!text-red-500 [&>*>_svg]:!text-red-500",
            },
          }}
        />
      </body>
    </html>
  );
}
