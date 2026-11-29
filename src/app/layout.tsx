import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trading and General Supplies Limited | Kenya",
  description: "General supplies, procurement, wholesale, ICT, office, cleaning and safety products across Kenya.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
