import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { EarlyAccessForm } from "@/components/early-access-form";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">من المعلّم… وإليه</span>
            <h1>
              كل ما يحتاجه <em>المعلّم،</em>
              <br />
              في مكان واحد.
            </h1>
            <p className="hero-copy">
              مدارِك بتقدّم حلولًا برمجية للمعلّمين، ومعاها منتج إدارة أعمال المعلّم المتاح الآن بإصداره الأول v1. ومجالات تانية بنجهّزها للإطلاق تدريجيًا.
            </p>
            <p className="hero-copy brand-promise">
              Everything You Need Under One Roof
            </p>
            <div className="actions">
              <Link className="button primary" href="/services">
                اكتشف خدماتنا ↖
              </Link>
              <Link className="button secondary" href="/products">
                استكشف منتجاتنا
              </Link>
            </div>
            <small>كل خدمة أو مشروع بيتحدد نطاقه وتفاصيله قبل الاتفاق.</small>
          </div>
          <div className="hero-art">
            <div className="hero-card">
              <b>
                مساحة المعلّم <span>مدارِك</span>
              </b>
              <strong>كل شغلك… أوضح.</strong>
              <small>حلول · محتوى · تجربة تعليمية</small>
              <div className="chart">
                {[35, 55, 43, 77, 62, 91, 70].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
            <label className="float a">✦ أدوات تخدم شغلك</label>
            <label className="float b">من مكان واحد، وبطريقتك</label>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">خدماتنا</span>
            <h2>خدمات رقمية وبرمجية تدعم شغلك التعليمي</h2>
            <p>
              خدمة الحلول البرمجية متاحة الآن. ومجالات إضافية هتكون متاحة تدريجيًا بعد تجهيزها.
            </p>
          </div>
          <div className="service-grid">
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
                <b>اعرف التفاصيل ←</b>
              </Link>
            ))}
          </div>
          <div className="section-actions">
            <Link className="button secondary" href="/services">
              كل خدماتنا
            </Link>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">قريبًا</span>
            <h2>مجالات إضافية نجهّزها لك.</h2>
            <p>هنعلن عن كل مجال عند جاهزيته. طباعة بطاقات تعريف الطلاب متاحة حاليًا كقدرة مساندة.</p>
            <p>منصات LMS · الحملات الإعلانية · إدارة السوشيال ميديا · التصميم والمحتوى · إنتاج الحصص · الطباعة العامة</p>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">منتجاتنا</span>
            <h2>منتج برمجي متاح للمعلّم</h2>
            <p>
              إدارة أعمال المعلّم متاح الآن بإصداره الأول v1، مع استمرار إضافة التحسينات والتحديثات.
            </p>
          </div>
          <div className="service-grid product-grid">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={product.href}
                className="service-card featured"
              >
                <small>{product.english}</small>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <span className="status">{product.status}</span>
                <b>تفاصيل المنتج ←</b>
              </Link>
            ))}
          </div>
          <div className="section-actions">
            <Link className="button secondary" href="/products">
              كل منتجاتنا
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="brand-art">
            <span className="brand-art-logo">
              <Image
                src="/brand/madarek-logo-dark-no-bg.png"
                alt="مدارِك"
                width={1024}
                height={1024}
              />
            </span>
          </div>
          <div>
            <span className="eyebrow">فكرتنا ببساطة</span>
            <h2>
              إنت تركّز في التعليم.
              <br />
              وإحنا نسهّل باقي الشغل.
            </h2>
            <p>
              بدل ما تدور على جهة مختلفة لكل احتياج، مدارك بتجمع الخدمات الرقمية
              والبرمجية والقدرات المساندة في تجربة أوضح. الطباعة والإنتاج المادي
              بيكونوا جزءًا من تنفيذ الخدمة لما المشروع يحتاجهم، مش خدمات منفصلة.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="early-access">
        <div className="container split">
          <div>
            <span className="eyebrow">خليك قريب</span>
            <h2>
              تابع تطور مدارك.
              <br />
              وخليك على تواصل.
            </h2>
            <p>
              سيب بياناتك، وهنبعتلك تحديثات عن الخدمات والمنتجات. التسجيل مش طلب
              شراء ومش بيلزمك بأي حاجة.
            </p>
          </div>
          <EarlyAccessForm />
        </div>
      </section>
    </>
  );
}
