import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: {
    default: "Bazaar Tailor | The order book",
    template: "%s | Bazaar Tailor",
  },
  description:
    "A little order, beautifully kept. The Bazaar Tailor order book.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/" aria-label="Bazaar Tailor home">
              <span className="brand-mark" aria-hidden="true">
                ✂
              </span>
              <span>
                Bazaar Tailor<small>THE NEIGHBOURHOOD ATELIER</small>
              </span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link className="nav-book" href="/orders">
                Order book <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </div>
        </header>
        <main id="main" className="main-content">
          {children}
        </main>
        <footer className="site-footer">
          <span>
            Bazaar Tailor <span aria-hidden="true">·</span> Made with care.
          </span>
          <span>
            Fullstack Web Development Lab{" "}
            <span className="footer-roll">Roll No. 247251</span>
          </span>
        </footer>
      </body>
    </html>
  );
}
