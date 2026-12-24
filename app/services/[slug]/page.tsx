import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import type { Metadata } from "next";

const legacyServiceRedirects: Record<string, string> = {
  "lms-platforms": "software-solutions",
  "custom-solutions": "software-solutions",
  publishing: "educational-content",
  printing: "educational-content",
};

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
  const legacyTarget = legacyServiceRedirects[slug];
  if (legacyTarget) permanentRedirect(`/services/${legacyTarget}`);

  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug];
  if (!detail) notFound();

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
            <span className="status">{service.status}</span>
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
                  {section.title === "منتجات مدارك" && (
                    <Link href="/products" className="service-back-link">
                      استكشف منتجات مدارك ←
                    </Link>
                  )}
                </div>
              </section>
            ))}
          </article>

          <aside className="service-detail-aside">
            <span className="status">{service.status}</span>
            <h3>عندك احتياج مشابه؟</h3>
            <p>
              ابعتلنا تفاصيل احتياجك، وهنراجع معاك النطاق والخطوات المناسبة قبل
              أي اتفاق.
            </p>
            <Link href="/#early-access" className="button primary">
              تواصل مع مدارك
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
