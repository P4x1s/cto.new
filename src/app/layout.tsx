import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "cto.new - Authentication",
  description: "Secure authentication for cto.new platform",
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
