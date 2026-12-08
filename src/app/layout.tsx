import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Wortwerk — German verbs in the present tense",
  description:
    "Search essential A1–B1 German verbs and learn every present-tense form with clear examples.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
