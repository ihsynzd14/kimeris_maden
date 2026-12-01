import { Fraunces } from "next/font/google";
import type { ReactNode } from "react";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

export default function NewsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={fraunces.variable}>
      <div className="news-grain" aria-hidden="true" />
      {children}
    </div>
  );
}
