import type { Metadata } from "next";
import { Figtree, Geist_Mono, Syne } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Lisa Safaris | Hosted journeys across Kenya",
    template: "%s · Lisa Safaris",
  },
  description:
    "Kenya safari operator hosting travellers in Ruma, Kisumu, Maasai Mara, Amboseli, Nakuru, and Samburu. Enquire for private journeys, camps, and guided wildlife experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${figtree.variable} ${syne.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SiteHeader transparent />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
