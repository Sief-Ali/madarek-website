import type { Metadata } from "next";
import Image from "next/image";
import { Cairo } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { SiteAnalytics } from "@/components/site-analytics";
import { BUSINESS_BASELINE_VERSION } from "@/data/business-version";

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
  other: {
    "madarek-business-version": BUSINESS_BASELINE_VERSION,
  },
  openGraph: {
    title: "مدارِك",
    description: "كل ما يحتاجه المعلّم، في مكان واحد.",
    locale: "ar_EG",
    type: "website",
  },
};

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
            <Link href="/" className="brand" aria-label="مدارِك - الرئيسية">
              <span className="brand-logo brand-logo-header">
                <Image
                  src="/brand/madarek-logo-light-no-bg.png"
                  alt="مدارِك"
                  width={1024}
                  height={1024}
                  priority
                />
              </span>
            </Link>
            <nav aria-label="التنقل الرئيسي">
              <Link href="/services">خدماتنا</Link>
              <Link href="/products">منتجاتنا</Link>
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
                <Link
                  href="/"
                  className="brand-logo footer-brand"
                  aria-label="مدارِك - الرئيسية"
                >
                  <Image
                    src="/brand/madarek-logo-dark-no-bg.png"
                    alt="مدارِك"
                    width={1024}
                    height={1024}
                  />
                </Link>
                <p>مساحة واحدة تدعم شغلك كمعلّم، من الإدارة إلى التجربة التعليمية.</p>
              </div>
              <nav className="footer-links" aria-label="روابط مهمة">
                <Link href="/services">خدماتنا</Link>
                <Link href="/products">منتجاتنا</Link>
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
              <span className="business-version">
                Business baseline v{BUSINESS_BASELINE_VERSION}
              </span>
            </small>
          </div>
        </footer>
        <SiteAnalytics />
      </body>
    </html>
  );
}
