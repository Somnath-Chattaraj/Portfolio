import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { profile } from "@/data/portfolio";

const heroEntrance = `
  (() => {
    if (location.hash && location.hash !== "#top") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      const key = "sc-hero-entrance";
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {}
    document.documentElement.dataset.heroEntrance = "";
  })();
`;

export const metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: "Somnath Chattaraj — Software Engineer",
    template: "%s | Somnath Chattaraj",
  },
  description:
    "Software engineer in Kolkata. Former Google software engineering intern, building thoughtful interfaces, reliable backend systems, and workflow automation. B.E. IT at Jadavpur University.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Somnath Chattaraj — Software Engineer",
    description:
      "Android Launcher3 contributions from my Google internship and six independent engineering projects.",
    url: profile.site,
    siteName: profile.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Somnath Chattaraj — Software engineer in Kolkata, India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somnath Chattaraj — Software Engineer",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/allura-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: heroEntrance }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
