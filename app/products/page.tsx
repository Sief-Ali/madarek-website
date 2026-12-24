import Link from "next/link";
import { products } from "@/data/products";

export const metadata = {
  title: "منتجاتنا",
  description: "تعرّف على منتجات مدارك البرمجية وحالة تطوير كل منتج.",
};

export default function Products() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">الرئيسية</Link> / منتجاتنا
          </div>
          <span className="eyebrow">منتجات مدارك</span>
          <h1>أدوات برمجية بنطوّرها لاحتياجات المعلّم.</h1>
          <p>
            المنتج هو أداة محددة لها اسمها ووظائفها وحالة تطويرها. وده مختلف عن
            الخدمات اللي بتوضح مجالات العمل والحلول اللي نقدر نقدّمها.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container service-grid product-grid">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={product.href}
              className="service-card featured"
            >
              <small>{product.english}</small>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <span className="status">{product.status}</span>
              <b>تفاصيل المنتج ←</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="section soft">
        <div className="container detail-card">
          <span className="eyebrow">العلاقة بين الخدمات والمنتجات</span>
          <h2>الحلول البرمجية خدمة، وإدارة أعمال المعلّم منتج.</h2>
          <p>
            خدمة الحلول البرمجية تشمل تصميم وتطوير حلول مختلفة. إدارة أعمال
            المعلّم منتج محدد من مدارك يندرج تحت المجال ده، وله صفحة وحالة تطوير
            مستقلة.
          </p>
          <Link href="/services/software-solutions" className="button primary">
            استكشف خدمة الحلول البرمجية
          </Link>
        </div>
      </section>
    </>
  );
}
