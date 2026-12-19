import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MainContent } from "@/components/layout/MainContent";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const siteTitle = "Business Advisory & Strategy Consulting in Kenya | Arvanto";
const siteDescription =
  "Business advisory and value creation consultancy in Nairobi, serving Kenya, East Africa and global markets with strategy, AI, data, risk and transformation.";

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://arvantoadvisory.com/#organization",
  name: "Arvanto",
  url: "https://arvantoadvisory.com",
  logo: "https://arvantoadvisory.com/icon.svg",
  description: siteDescription,
  areaServed: [
    { "@type": "Country", name: "Kenya" },
    { "@type": "Place", name: "East Africa" },
    { "@type": "Place", name: "Global markets" },
  ],
  knowsAbout: [
    "Business advisory",
    "Business consultancy",
    "Strategy consulting",
    "Corporate strategy",
    "Business transformation",
    "Digital transformation",
    "AI consulting",
    "AI strategy",
    "Data and decision intelligence",
    "Quantitative risk",
    "Value creation advisory",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+254743057056",
    email: "contact@arvanto.com",
    contactType: "Business enquiries",
    availableLanguage: "English",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arvantoadvisory.com"),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon.svg",
  },
  keywords: [
    "Arvanto",
    "Business Advisory",
    "Business Consultancy",
    "Strategy Consulting",
    "Corporate Strategy",
    "Business Transformation",
    "Digital Transformation",
    "AI Consulting",
    "AI Strategy",
    "Data & Decision Intelligence",
    "Risk & Performance",
    "Quantitative Risk",
    "Management Consulting Kenya",
    "East Africa",
    "Value Creation Advisory",
  ],
  authors: [{ name: "Arvanto" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://arvantoadvisory.com",
    type: "website",
    locale: "en_US",
    siteName: "Arvanto",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Arvanto — Strategy. Intelligence. Transformation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-page dark:bg-page-dark text-dark dark:text-white antialiased transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationStructuredData).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
          <Header />
          <MainContent>{children}</MainContent>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
