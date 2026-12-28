import { siteFontClassName } from "../siteFonts";

export default function ClassicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={siteFontClassName}>{children}</div>;
}
