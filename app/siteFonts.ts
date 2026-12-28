import localFont from "next/font/local";

const display = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-display",
  weight: "300 700",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "100 800",
});

export const siteFontClassName = `${display.variable} ${mono.variable} ${display.className}`;
