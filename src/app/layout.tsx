import type { Metadata } from "next";
import "../../styles/globals.css";

export const metadata: Metadata = {
  title: "Alexander William Lim | Portfolio",
  description: "Portfolio website of Alexander William Lim, a web and game development enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <div>
            {children}
        </div>
      </body>
    </html>
  );
}
