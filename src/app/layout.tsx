import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionWrapper";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Jaffna Dental Clinic – Dr. Purushothaman's Dental Clinic | 181 KKS Road, Jaffna",
  description:
    "Led by Dr. Purushothaman in partnership with Jaffna Dental Implant Centre, Jaffna Dental Clinic delivers gentle preventive dentistry, clear aligners, and permanent dental implants at 181 KKS Road, Jaffna.",
  keywords: [
    "Jaffna Dental Clinic",
    "Dr. Purushothaman",
    "Jaffna Dental Implant Centre",
    "Dental Implants Jaffna",
    "Clear Aligners Jaffna",
    "Dentist 181 KKS Road Jaffna",
    "Dental Care Sri Lanka",
  ],
  openGraph: {
    title: "Jaffna Dental Clinic – Dr. Purushothaman's Dental Clinic",
    description:
      "World-class dental care for our Jaffna community. Gentle preventive dentistry, clear aligners, and permanent dental implants at 181 KKS Road, Jaffna.",
    type: "website",
    locale: "en_LK",
  },
  icons: {
    icon: "/images/Jaffna Dental Clinic Mascot Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-brown antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-brown focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
