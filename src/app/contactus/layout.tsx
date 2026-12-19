import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Arvanto | Business Advisory in Kenya",
  description:
    "Talk with Arvanto's Nairobi-based advisory team about strategy consulting, AI, data intelligence, quantitative risk and business transformation in Kenya and East Africa.",
  alternates: {
    canonical: "/contactus",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
