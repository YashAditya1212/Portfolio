import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const cholleo = localFont({
  src: "./fonts/Cholleo-9YJ1B.woff",
  variable: "--font-cholleo",
  display: "swap",
});

const siteUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Yash Aditya Mishra — Full Stack Developer & DevOps Engineer",
  description:
    "Portfolio of Yash Aditya Mishra — full stack developer and DevOps engineer. Selected projects, skills, and contact.",
  openGraph: {
    title: "Yash Aditya Mishra — Full Stack Developer & DevOps Engineer",
    description:
      "Portfolio of Yash Aditya Mishra — full stack developer and DevOps engineer. Selected projects, skills, and contact.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Aditya Mishra — Full Stack Developer & DevOps Engineer",
    description:
      "Portfolio of Yash Aditya Mishra — full stack developer and DevOps engineer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cholleo.variable}>
      <head>
        {/* Applies the saved theme before first paint, so there's no flash
            of the wrong theme on load. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('theme');
                if (saved === 'light') {
                  document.documentElement.classList.add('light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="bg-ink text-ivory antialiased">{children}</body>
    </html>
  );
}
