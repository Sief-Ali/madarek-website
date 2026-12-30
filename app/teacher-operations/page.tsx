import Image from "next/image";
import Link from "next/link";
import { AppRequestForm } from "@/components/app-request-form";
import { ProductGallery } from "@/components/product-gallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "إدارة أعمال المعلّم",
  description:
    "منتج مدارك لإدارة الطلاب والمجموعات والحضور والامتحانات.",
};

const productAreas = [
  {
    title: "الطلاب وملفاتهم",
    description:
      "احتفظ ببيانات طلابك وسجلاتهم في مساحة واحدة بدل تكرار نفس المعلومات في أكتر من كشف. تقدر ترتّب الطلاب حسب مجموعاتهم ودرجاتهم وتحدّث بياناتهم مع تغيّر احتياجاتك.",
  },
  {
    title: "المجموعات والصفوف",
    description:
      "نظّم مجموعاتك والصفوف أو المراحل المرتبطة بيها، وانقل الطالب بين المجموعات عند الحاجة مع الحفاظ على تنظيم سجلاته.",
  },
  {
    title: "أماكن التدريس",
    description:
      "لو بتشرح في أكتر من سنتر أو مكان، تقدر ترتّب مجموعاتك حسب مكان التدريس. المكان هنا جزء من تنظيم شغلك كمعلّم، مش هو صاحب الحساب أو مالك سجلات طلابك.",
  },
  {
    title: "الحضور باستخدام الباركود",
    description:
      "استخدم قارئ باركود USB وبطاقات الطلاب لتسهيل الوصول لسجل الطالب وتسجيل الحضور. وتفضل بيانات الطالب داخل حسابك، مش مكتوبة مكشوفة على البطاقة.",
  },
  {
    title: "الامتحانات والتقييمات",
    description:
      "نظّم الامتحانات ودرجات الطلاب وتقييماتهم بحيث تقدر ترجع لسجل كل طالب وتتابع مستواه عبر مجموعاتك.",
  },
  {
    title: "متابعة التواصل مع أولياء الأمور",
    description:
      "جهّز ونظّم رسائل المتابعة من خلال قائمة WhatsApp المخصصة، وراجع الرسائل قبل إرسالها حسب طريقة تواصلك مع كل ولي أمر.",
  },
];

export default function TeacherOperations() {
  return (
    <>
      <section className="small-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">الرئيسية</Link> /{" "}
            <Link href="/products">منتجاتنا</Link> / إدارة أعمال المعلّم
          </div>
          <span className="eyebrow">منتج مدارك الأول · Teacher Operations</span>
          <h1>إدارة أعمال المعلّم</h1>
          <p>
            منتج برمجي متاح الآن، يساعد المعلّم على تنظيم
            الطلاب والمجموعات وأماكن التدريس والحضور والامتحانات والمتابعة من
            مساحة واحدة.
          </p>
          <a href="#request" className="button primary">
            اطلب المنتج أو تواصل معنا ↓
          </a>
          <span className="status">متاح الآن</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">App Preview</span>
            <h2>واجهة البرنامج من الداخل</h2>
            <p>
              لقطات من واجهة المنتج المتاح حاليًا توضّح تجربة الاستخدام والوظائف الأساسية.
            </p>
          </div>
          <ProductGallery />
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">مصمم للمعلّم</span>
            <h2>كل جزء من شغلك له مكان واضح.</h2>
            <p>
              المنتج موجّه للمعلّم نفسه؛ سواء بتدرّس في مكان واحد أو بتتنقل بين
              أكتر من مكان ومجموعة.
            </p>
          </div>
          <div className="service-detail-product-grid">
            {productAreas.map((area, index) => (
              <article className="service-detail-product-card" key={area.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">من البيانات لقرارات أوضح</span>
            <h2>مش الهدف إنك تسجّل بيانات وبس.</h2>
            <p>
              اجمع بيانات الطلاب والحضور ونتائج الامتحانات في مكان واحد، وارجع
              لها بسهولة وقت ما تحتاج تراجع مجموعة أو تتابع طالب.
            </p>
            <ul className="feature-list">
              <li>الرجوع لسجل الطالب ومجموعته بسهولة</li>
              <li>مراجعة الحضور والغياب حسب المجموعة</li>
              <li>متابعة نتائج الامتحانات والتقييمات</li>
              <li>تنظيم بياناتك عبر أماكن التدريس المختلفة</li>
            </ul>
          </div>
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
        </div>
      </section>

      <section className="section soft">
        <div className="container detail-card">
          <span className="eyebrow">خدمة اختيارية لمستخدمي البرنامج</span>
          <h2>طباعة بطاقات تعريف الطلاب</h2>
          <p>
            لو بتستخدم برنامج إدارة أعمال المعلّم، تقدر تطلب من مدارك طباعة
            بطاقات تعريف الطلاب الخاصة بيك. الخدمة اختيارية، وتكلفتها منفصلة عن
            سعر البرنامج، وهنوضّح لك تكلفة الطباعة قبل تأكيد الطلب.
          </p>
        </div>
      </section>

      <section className="section soft" id="request">
        <div className="container request-layout">
          <div>
            <span className="eyebrow">التواصل حول المنتج</span>
            <h2>خلّينا نعرف احتياجك.</h2>
            <p>
              لو حابب تستخدم المنتج أو تناقش احتياجك، ابعتلنا بيانات التواصل وسنتواصل معك لتوضيح الخطوات والتفاصيل.
            </p>
            <p className="request-note">
              تواصل معنا لمعرفة تفاصيل الحصول على المنتج.
            </p>
          </div>
          <AppRequestForm />
        </div>
      </section>
    </>
  );
}
