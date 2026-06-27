import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollManager from "@/components/ScrollManager";

export const metadata: Metadata = {
  title: "Clykur Manufacturing — Advanced Manufacturing Company",
  description:
    "Clykur Manufacturing Manufacturing Company — precision engineering, industrial automation, and scalable manufacturing solutions for global businesses.",
  openGraph: {
    title: "Clykur Manufacturing — Advanced Manufacturing Company",
    description:
      "Clykur Manufacturing Manufacturing Company — precision engineering, industrial automation, and scalable manufacturing solutions for global businesses.",
    images: ["/opengraph.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clykur Manufacturing — Advanced Manufacturing Company",
    description:
      "Clykur Manufacturing Manufacturing Company — precision engineering, industrial automation, and scalable manufacturing solutions for global businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-accent selection:text-white">
        <TooltipProvider>
          <ScrollManager />
          {children}
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
