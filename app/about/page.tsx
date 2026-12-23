import Link from "next/link";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">الرئيسية</Link> / عن مدارك
          </div>
          <span className="eyebrow">عن مدارك</span>
          <h1>بنطوّر أدوات وخدمات تساعد المعلّم يطوّر شغله.</h1>
          <p>
            مدارِك مشروع خدمات رقمية وتعليمية بيبدأ من احتياجات المعلّم اليومية،
            وبيجمع بين البرمجيات والتصميم والإنتاج والخدمات المساندة.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-card">
          <h2>منظومة بتتكوّن خطوة بخطوة</h2>
          <p>
            بنقدّم خدمات تساعد المعلّم في تنظيم شغله وتطوير محتواه وتجربته
            التعليمية، ويمكنك استكشاف نطاق كل خدمة وحالتها من صفحة الخدمات.
          </p>
          <Link href="/services" className="button primary">
            استكشف الخدمات
          </Link>
        </div>
      </section>

      <section className="section soft">
        <div className="container detail-card">
          <span className="eyebrow">خلف مدارك</span>
          <h2>تأسيس وتطوير سيف علي</h2>
          <p>
            مدارِك مشروع أسّسه ويطوّره سيف علي، مع اهتمام ببناء منتجات برمجية
            عملية وتجارب رقمية واضحة تخدم احتياجات المعلّمين.
          </p>
          <a
            className="button secondary"
            href="https://sief.is-a.dev"
            target="_blank"
            rel="noreferrer"
          >
            استكشف أعمال سيف ومشروعاته ↗
          </a>
        </div>
      </section>
    </>
  );
}
