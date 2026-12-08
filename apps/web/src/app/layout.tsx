import type { Metadata, Viewport } from "next";
import "../../styles/theme.css";

export const metadata: Metadata = {
  title: "Mongol Poker — Texas Hold'em",
  description: "Монгол хэл дээрх үнэгүй виртуал чиптэй Texas Hold'em покерын платформ.",
  applicationName: "Mongol Poker",
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  themeColor: "#080b12",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
