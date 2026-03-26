import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sandbex — Ship demos, not credentials",
  description:
    "Secure, temporary preview environments for AI agent demos. Let prospects try your agent without exposing your backend.",
  openGraph: {
    title: "Sandbex — Ship demos, not credentials",
    description:
      "Secure, temporary preview environments for AI agent demos. Let prospects try your agent without exposing your backend.",
    type: "website",
    url: "https://www.sandbex.com",
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans noise-bg">
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
