import { siteFontClassName } from "../siteFonts";

export default function ResumeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={siteFontClassName}>{children}</div>;
}
