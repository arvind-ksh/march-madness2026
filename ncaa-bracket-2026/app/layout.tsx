import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2026 NCAA March Madness | Bracket Analysis",
  description: "Interactive 2026 NCAA Tournament bracket analysis powered by Kaggle March Machine Learning Mania dataset — real results, ML predictions & statistical insights.",
  openGraph: {
    title: "2026 NCAA March Madness Bracket Analysis",
    description: "Real bracket results + ML-powered analysis from the Kaggle March Machine Learning Mania 2026 dataset",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen noise">{children}</body>
    </html>
  );
}
