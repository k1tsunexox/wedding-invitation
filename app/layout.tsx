import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Darwin & Ginalyn | March 26, 2027",
  description:
    "Join Darwin and Ginalyn for their wedding celebration in Manila on March 26, 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
