import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaptopWave | Laptops in Pakistan",
  description: "Compare imported and box-pack laptops at LaptopWave. See your exact unit on WhatsApp before nationwide dispatch from Shan Electronics, Bhakkar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-PK"><body>{children}</body></html>;
}
