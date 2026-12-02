import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/smooth-scroll";

// Instrument Serif only comes in 400 (plus italic); heavier weights on the
// page are synthesized by the browser.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Artfol is joining Artiss",
  description:
    "Artfol is becoming Artiss. Here's what's changing, what's staying the same, and what happens next.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
