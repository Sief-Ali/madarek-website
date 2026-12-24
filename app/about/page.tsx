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
          <h1>كل ما يحتاجه المعلّم، في مكان واحد.</h1>
          <p>
            مدارِك مشروع خدمات رقمية وحلول برمجية للمعلّمين في مصر. بنجمع
            مجالات مختلفة من التطوير والتصميم والمحتوى والإنتاج، وننسّق القدرات
            المساندة عند الحاجة، عشان المعلّم ما يضطرش يدير أكتر من جهة لنفس
            المشروع.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-card">
          <span className="eyebrow">خدماتنا ومنتجاتنا</span>
          <h2>الخدمات بتوضح بنعمل إيه، والمنتجات بتوضح بنقدّم إيه.</h2>
          <p>
            خدمات مدارك هي مجالات العمل والحلول اللي بنقدر ننفذها. أما المنتجات
            فهي أدوات محددة لها اسم ووظائف وحالة تطوير مستقلة. مثال على ده منتج
            إدارة أعمال المعلّم، اللي يندرج تحت مجال الحلول البرمجية.
          </p>
          <div className="actions">
            <Link href="/services" className="button primary">
              استكشف الخدمات
            </Link>
            <Link href="/products" className="button secondary">
              استكشف المنتجات
            </Link>
          </div>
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
