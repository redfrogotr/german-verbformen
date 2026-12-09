import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Wortwerk — German verb conjugations",
  description:
    "Search German verbs from A1 to B1 and learn their Präsens and Perfekt forms.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
