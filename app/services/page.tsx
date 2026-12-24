import Link from "next/link";
import { services } from "@/data/services";

export const metadata = {
  title: "خدماتنا",
  description:
    "استكشف خدمات مدارك للمعلّمين، من الحلول البرمجية المتاحة إلى المجالات القادمة.",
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
          <h1>كل احتياجات شغلك التعليمي، في صورة خدمات.</h1>
          <p>
            اكتشف مجالات خدمات مدارك، وتعرّف على تفاصيل كل خدمة. الحلول البرمجية
            متاحة الآن، وباقي الخدمات هنعلن عن استقبال طلباتها عند جاهزيتها.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container service-grid">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={`service-card ${service.availability === "available" ? "featured" : ""}`}
            >
              <small>{service.number} / 08</small>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className={`status ${service.availability === "available" ? "status-available" : "status-upcoming"}`}>
                {service.status}
              </span>
              <b>تفاصيل الخدمة ←</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="section soft">
        <div className="container detail-card">
          <span className="eyebrow">قدرة متاحة</span>
          <h2>طباعة بطاقات تعريف الطلاب</h2>
          <p>
            تتوفر حاليًا طباعة بطاقات تعريف الطلاب كقدرة مساندة، ويمكنك
            الاستفسار عنها ضمن احتياجاتك.
          </p>
        </div>
      </section>
    </>
  );
}
