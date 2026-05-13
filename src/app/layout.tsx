import type { Metadata } from "next";
import "../../styles/globals.css";

export const metadata: Metadata = {
  title: "Alexander William Lim | Portfolio",
  description: "Portfolio website of Alexander William Lim, a web and game development enthusiast.",
  icons: {
    icon: [
      {
        url: "/sparkle.jpg",
        type: "image/jpeg",
      },
    ],
    shortcut: "/sparkle.jpg",
    apple: "/sparkle.jpg",
  },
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
