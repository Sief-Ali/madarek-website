import Link from "next/link";
import {notFound} from "next/navigation";
import {services} from "@/data/services";
import {serviceDetails} from "@/data/service-details";
import type {Metadata} from "next";

export function generateStaticParams(){
  return services.filter(service=>!service.featured).map(service=>({slug:service.slug}));
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  return {title:services.find(service=>service.slug===slug)?.title??"الخدمة"};
}

export default async function Service({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const service=services.find(item=>item.slug===slug&&!item.featured);
  if(!service)notFound();

  const detail=serviceDetails[service.slug];
  if(!detail)notFound();

  return <>
    <section className="page-hero service-detail-hero">
      <div className="container">
        <div className="breadcrumb"><Link href="/">الرئيسية</Link> / <Link href="/services">خدماتنا</Link> / {service.title}</div>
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
          {detail.sections.map((section,index)=>
            <section className="service-detail-block" key={section.title}>
              <span className="service-detail-index">{String(index+1).padStart(2,"0")}</span>
              <div>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                {section.items&&<ul className="service-detail-list">{section.items.map(item=><li key={item}>{item}</li>)}</ul>}
              </div>
            </section>
          )}
        </article>

        <aside className="service-detail-aside">
          <span className="status">{service.status}</span>
          <h3>خلّيك قريب من إطلاق الخدمة</h3>
          <p>بنجهّز الخدمة على مراحل، وبنراجع طريقة تقديمها وتفاصيلها قبل فتح الطلبات. سجّل اهتمامك علشان توصلك التحديثات.</p>
          <Link href="/#early-access" className="button primary">سجّل اهتمامك</Link>
          <div className="service-detail-note">
            <strong>ملاحظة عن التوفّر</strong>
            <p>{detail.note}</p>
          </div>
          <Link href="/services" className="service-back-link">← ارجع لكل الخدمات</Link>
        </aside>
      </div>
    </section>
  </>;
}