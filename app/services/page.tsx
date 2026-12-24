import Link from "next/link";
import { services } from "@/data/services";

export const metadata = {
  title: "خدماتنا",
  description:
    "استكشف الخدمات الرقمية والبرمجية التي تقدمها مدارك للمعلّمين.",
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
          <h1>خدمات رقمية وبرمجية تحت سقف واحد.</h1>
          <p>
            بنجمع قدرات مختلفة تساعدك تطوّر شغلك التعليمي. كل مشروع بيتحدد
            حسب احتياجك ونطاقه، وممكن ننسّق القدرات المساندة زي الطباعة والإنتاج
            ضمن الخدمة بدل ما تحتاج تتعامل مع جهات متعددة.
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
              <small>{service.number} / 05</small>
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
