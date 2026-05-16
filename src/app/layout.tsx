import type { Metadata } from "next";
import "@/app/globals.css";
import { SmoothScrollProvider } from "@/components/animation/smooth-scroll-provider";

export const metadata: Metadata = {
  title: "KineticCrimson | Interactive Motion Playground",
  description:
    "A premium cinematic motion playground for technical animation systems, portfolio interactions, and crimson-lit interface choreography.",
  keywords: ["KineticCrimson", "motion design", "creative developer", "animation playground"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#hero" className="skip-link">
          Skip to content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
