import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "INVICTO | Software Engineering, Cybersecurity & AI Solutions",
  description:
    "INVICTO is a software, cybersecurity, and AI engineering company delivering custom software, web and mobile platforms, cloud solutions, ethical hacking, security audits, and enterprise AI systems.",
  keywords: [
    "INVICTO",
    "Software Company",
    "Cybersecurity",
    "AI Solutions",
    "AI Agents",
    "Web Development",
    "App Development",
    "Ethical Hacking",
    "Cloud Solutions",
    "Kozhikode",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-lavender-ambient text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
