import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "./portfolio";
import { MotionProvider } from "./motion";
import SiteNav from "./site-nav";

export const metadata = {
  title: { default: "Sukalyan Roy — Full-Stack Developer", template: "%s | Sukalyan Roy" },
  description: "Sukalyan Roy is a full-stack developer in Kolkata building multi-tenant applications, AI tools, and cloud infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/" aria-label="Sukalyan Roy, home">
              <span className="brand-mark" aria-hidden="true">SR</span>
              <span>{profile.name}</span>
            </Link>
            <SiteNav />
          </div>
        </header>
        <MotionProvider>{children}</MotionProvider>
        <footer className="site-footer">
          <div className="container footer-inner">
            <span>{profile.name} <span className="footer-location">· {profile.location}</span></span>
            <a href={profile.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <details className="container credits">
            <summary>3D credits</summary>
            <p>3D models: <a href="https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66">“Gaming Desktop PC”</a> by <a href="https://sketchfab.com/Yolala1232">Yolala1232</a> and <a href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70">“Stylized planet”</a> by <a href="https://sketchfab.com/cmzw">cmzw</a>, licensed under <a href="http://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
          </details>
        </footer>
      </body>
    </html>
  );
}
