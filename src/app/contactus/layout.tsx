import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Arvanto | Business Advisory & Consultancy",
  description:
    "Contact Arvanto to discuss your business strategy, AI, data intelligence, risk, or transformation priorities with our advisory team.",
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
