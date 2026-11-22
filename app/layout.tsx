import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { company } from "@/lib/data/company";
import { Providers } from "@/components/layout/Providers";
import { RMinesPreloader, preloaderGateScript } from "@/components/ui/RMinesPreloader";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "RMines | Recruitment & Talent Acquisition Agency in Bangalore";
const description =
  "RMines Services is a Bangalore-based talent acquisition firm offering executive search, contract staffing, direct hire, RPO and HR consulting for construction, real estate, infrastructure, interiors, PMC and manufacturing.";

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: { default: title, template: "%s | RMines" },
  description,
  applicationName: company.shortName,
  keywords: [
    "recruitment agency Bangalore",
    "talent acquisition services",
    "executive search",
    "contract staffing",
    "recruitment process outsourcing",
    "HR consulting",
    "construction recruitment",
    "real estate recruitment",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.legalName,
    title,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#091C33",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EmploymentAgency",
  name: company.legalName,
  alternateName: company.shortName,
  url: company.siteUrl,
  logo: `${company.siteUrl}/images/brand/rmines-logo.png`,
  slogan: company.tagline,
  foundingDate: String(company.established),
  telephone: company.phone.e164,
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressRegion: "Karnataka", addressCountry: "IN" },
  areaServed: ["India", "United Arab Emirates", "Kuwait", "Japan"],
  founder: { "@type": "Person", name: "Ramya Rajesh" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${manrope.variable} ${inter.variable} antialiased`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: preloaderGateScript }} />
        <RMinesPreloader />
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-navy-deep px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
