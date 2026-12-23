import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import "./globals.css";
import Link from "next/link";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "مدارِك | كل ما يحتاجه المعلّم، في مكان واحد",
    template: "%s | مدارِك",
  },
  description:
    "مدارِك — خدمات رقمية وبرمجية تساعد المعلّم على إدارة عمله وتطوير تجربته التعليمية.",
  openGraph: {
    title: "مدارِك",
    description: "كل ما يحتاجه المعلّم، في مكان واحد.",
    locale: "ar_EG",
    type: "website",
  },
};

function sanitizeAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent {
  // Do not send query-string values (which can contain personal or tracking data).
  return {
    ...event,
    url: event.url.split("?")[0],
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <header className="site-header">
          <div className="container nav-inner">
            <Link href="/" className="brand">
              <span className="brand-mark">م</span>مدارِك
            </Link>
            <nav>
              <Link href="/services">خدماتنا</Link>
              <Link href="/about">عن مدارك</Link>
            </nav>
            <Link href="/#early-access" className="nav-cta">
              سجّل اهتمامك ↖
            </Link>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            <div className="footer-top">
              <div>
                <b>مدارِك</b>
                <p>مساحة واحدة تدعم شغلك كمعلّم، من الإدارة إلى التجربة التعليمية.</p>
              </div>
              <nav className="footer-links" aria-label="روابط مهمة">
                <Link href="/about">عن مدارك</Link>
                <Link href="/privacy">سياسة الخصوصية</Link>
                <Link href="/terms">الشروط والأحكام</Link>
                <Link href="/terms#acceptable-use">قواعد الاستخدام</Link>
                <a href="https://sief.is-a.dev" target="_blank" rel="noreferrer">
                  أعمال سيف علي ↗
                </a>
              </nav>
            </div>
            <small className="footer-credit">
              <span>© {new Date().getFullYear()} مدارِك</span>
              <span>
                تأسيس وتطوير{" "}
                <a href="https://sief.is-a.dev" target="_blank" rel="noreferrer">
                  سيف علي
                </a>
              </span>
            </small>
          </div>
        </footer>
        <Analytics beforeSend={sanitizeAnalyticsEvent} />
      </body>
    </html>
  );
}
