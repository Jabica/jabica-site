import type { Metadata } from "next";
import { siteFontClassName } from "../siteFonts";
import { everydaySrc, skiSrc } from "./heroAssets";

export const metadata: Metadata = {
  title: "Gabriel Jabour — In Motion",
  description: "An interactive portrait and personal portfolio of Gabriel Jabour, from technology projects to moments beyond the desk.",
  icons: {
    icon: "/portifolio/icon.svg",
    shortcut: "/portifolio/icon.svg",
  },
};

export default function PortifolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={siteFontClassName}>
      <link rel="preload" as="image" href={everydaySrc} fetchPriority="high" />
      <link rel="preload" as="image" href={skiSrc} fetchPriority="high" />
      {children}
    </div>
  );
}
