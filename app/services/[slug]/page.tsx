import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import type { Metadata } from "next";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return { title: service?.title ?? "الخدمة" };
}

export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug];
  if (!detail) notFound();

  const available = service.availability === "available";
  const interestUrl = `/?interest=${service.slug}#early-access`;

  return (
    <>
      <section className="page-hero service-detail-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">الرئيسية</Link> /{" "}
            <Link href="/services">خدماتنا</Link> / {service.title}
          </div>
          <span className="eyebrow">{detail.eyebrow}</span>
          <h1>{service.title}</h1>
          <p className="service-detail-lead">{detail.introduction}</p>
          <div className="service-detail-meta">
            <span className={`status ${available ? "status-available" : "status-upcoming"}`}>
              {service.status}
            </span>
            <span>{service.english}</span>
          </div>
        </div>
      </section>

      <section className="section service-detail-section">
        <div className="container service-detail-layout">
          <article className="service-detail-main">
            <span className="eyebrow">عن الخدمة</span>
            <h2>{detail.headline}</h2>
            <p className="service-detail-outcome">{detail.outcome}</p>
            {detail.sections.map((section, index) => (
              <section className="service-detail-block" key={section.title}>
                <span className="service-detail-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                  {section.items && (
                    <ul className="service-detail-list">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
            {service.slug === "printing" && (
              <div className="detail-card">
                <span className="eyebrow">متاح حاليًا</span>
                <h3>طباعة بطاقات تعريف الطلاب</h3>
                <p>
                  طباعة بطاقات تعريف الطلاب متاحة حاليًا كقدرة مساندة، حتى مع
                  كون خدمات الطباعة العامة ضمن المجالات القادمة.
                </p>
                <Link href="/?interest=student-id-printing#early-access" className="button secondary">
                  استفسر عن بطاقات الطلاب
                </Link>
              </div>
            )}
          </article>

          <aside className="service-detail-aside">
            <span className={`status ${available ? "status-available" : "status-upcoming"}`}>
              {service.status}
            </span>
            <h3>{available ? "عندك احتياج مشابه؟" : "مهتم بالخدمة؟"}</h3>
            <p>
              {available
                ? "شاركنا تفاصيل احتياجك، وهنكون على تواصل معاك لمناقشة الحل المناسب."
                : "سجّل اهتمامك بالخدمة، وهنكون على تواصل معاك عند بدء استقبال الطلبات."}
            </p>
            <Link href={interestUrl} className="button primary">
              {available ? "تواصل معنا" : "سجّل اهتمامك"}
            </Link>
            <Link href="/services" className="service-back-link">
              ← ارجع لكل الخدمات
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
