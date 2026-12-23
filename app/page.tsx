import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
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
              مدارِك مساحة بتجمع الخدمات الرقمية والبرمجية اللي تساعدك تدير شغلك،
              تطوّر محتواك، وتقدّم تجربة تعليمية أفضل — من أول تنظيم الطلاب لحد
              إنتاج حصصك.
            </p>
            <div className="actions">
              <Link className="button primary" href="/services">
                اكتشف خدمات مدارك ↖
              </Link>
              <a className="button secondary" href="#early-access">
                خليك من أوائلنا
              </a>
            </div>
            <small>بنبدأ خطوة بخطوة، وخدماتنا هتكون متاحة تباعًا.</small>
          </div>
          <div className="hero-art">
            <div className="hero-card">
              <b>
                مساحة المعلّم <span>مدارِك</span>
              </b>
              <strong>كل شغلك… أوضح.</strong>
              <small>إدارة · محتوى · تجربة تعليمية</small>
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
            <span className="eyebrow">خدمات مدارك</span>
            <h2>مش مجرد برنامج… منظومة بتكبر مع احتياجاتك</h2>
            <p>
              مجموعة خدمات مترابطة، تقدر تبدأ باللي تحتاجه دلوقتي وتوسّع تجربتك
              مع الوقت.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={
                  service.featured
                    ? "/teacher-operations"
                    : `/services/${service.slug}`
                }
                className={`service-card ${service.featured ? "featured" : ""}`}
              >
                <small>{service.number} / 08</small>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="status">{service.status}</span>
                <b>اعرف التفاصيل ←</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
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
              فاهمين إن شغل المعلّم مش بيقف عند شرح الحصة. فيه تنظيم ومتابعة
              ومحتوى وتسويق وتجهيزات كتير. مدارك بتجمع الخدمات دي في تجربة واحدة،
              من غير ما تفترض إن كل معلّم محتاج نفس الحل.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="early-access">
        <div className="container split">
          <div>
            <span className="eyebrow">خليك قريب</span>
            <h2>
              مدارك لسه بتبدأ.
              <br />
              خلّيك من أوائل الناس.
            </h2>
            <p>
              سيب بياناتك، وهنبعتلك تحديثات عن إطلاق الخدمات والمنتجات الجديدة.
              التسجيل مش طلب شراء ومش بيلزمك بأي حاجة.
            </p>
          </div>
          <EarlyAccessForm />
        </div>
      </section>
    </>
  );
}
