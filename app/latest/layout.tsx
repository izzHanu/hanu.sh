import type { Metadata } from "next";
import "./latest.css";

export const metadata: Metadata = {
  title: "hanu",
};

// The `latest` class is what latest.css keys the paper on (via :root:has), so
// the rest of the site keeps its own colors.
export default function LatestLayout({ children }: { children: React.ReactNode }) {
  return <div className="latest">{children}</div>;
}
