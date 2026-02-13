import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pet Judge AI",
  description: "A pet themed AI wrapper powered by Groq",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white">
        {children}
      </body>
    </html>
  );
}
