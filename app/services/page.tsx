import Link from "next/link";
import { services } from "@/data/services";

export const metadata = {
  title: "خدماتنا",
  description:
    "استكشف خدمة الحلول البرمجية المتاحة من مدارك للمعلّمين.",
};

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">الرئيسية</Link> / خدماتنا
          </div>
          <span className="eyebrow">خدمات مدارك</span>
          <h1>حلول برمجية تساعدك تطوّر شغلك التعليمي.</h1>
          <p>
            خدمة الحلول البرمجية متاحة الآن. أما المجالات الأخرى مثل التسويق وإدارة السوشيال ميديا ومنصات LMS والإنتاج والطباعة العامة فهي ضمن خطط مدارك القادمة. وتتوفر حاليًا طباعة بطاقات تعريف الطلاب كقدرة مساندة.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container service-grid">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="service-card"
            >
              <small>{service.number} / 01</small>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="status">{service.status}</span>
              <b>تفاصيل الخدمة ←</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="section soft">
        <div className="container detail-card">
          <span className="eyebrow">قريبًا</span>
          <h2>مجالات جديدة ضمن خطة مدارك.</h2>
          <p>نعمل على تجهيز مجالات إضافية، وسيتم الإعلان عن كل مجال عند جاهزيته.</p>
          <ul>
            <li>منصات التعلّم الإلكتروني (LMS).</li>
            <li>الحملات الإعلانية والتسويقية.</li>
            <li>إدارة صفحات التواصل الاجتماعي وصناعة محتواها.</li>
            <li>التصميم والإنتاج الإبداعي والمحتوى التعليمي.</li>
            <li>إنتاج وتصوير الحصص والاستوديوهات.</li>
            <li>الطباعة العامة والمطبوعات التعليمية.</li>
          </ul>
          <p>متاح حاليًا أيضًا: طباعة بطاقات تعريف الطلاب.</p>
        </div>
      </section>
      <section className="section soft">
        <div className="container detail-card">
          <span className="eyebrow">خدمات ومنتجات</span>
          <h2>الخدمة هي القدرة، والمنتج هو الأداة.</h2>
          <p>
            الحلول البرمجية هي إحدى خدمات مدارك، ومنتج إدارة أعمال المعلّم مثال
            على منتج برمجي يندرج تحتها. استكشف المنتجات لمعرفة تفاصيل كل منتج
            وحالته الحالية.
          </p>
          <Link href="/products" className="button primary">
            استكشف منتجاتنا
          </Link>
        </div>
      </section>
    </>
  );
}
