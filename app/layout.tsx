import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollManager from "@/components/ScrollManager";

export const metadata: Metadata = {
  title: "Nexara — Advanced Manufacturing Company",
  description:
    "Nexara Manufacturing Company — precision engineering, industrial automation, and scalable manufacturing solutions for global businesses.",
  openGraph: {
    title: "Nexara — Advanced Manufacturing Company",
    description:
      "Nexara Manufacturing Company — precision engineering, industrial automation, and scalable manufacturing solutions for global businesses.",
    images: ["/opengraph.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexara — Advanced Manufacturing Company",
    description:
      "Nexara Manufacturing Company — precision engineering, industrial automation, and scalable manufacturing solutions for global businesses.",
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
