"use client";

import { FormEvent, useEffect, useState } from "react";
import { services } from "@/data/services";

export function EarlyAccessForm() {
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [serviceInterest, setServiceInterest] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setServiceInterest(params.get("interest") ?? "");
  }, []);

  const selectedService =
    services.find((service) => service.slug === serviceInterest)?.title ??
    (serviceInterest === "student-id-printing" ? "طباعة بطاقات تعريف الطلاب" : "");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error);

      setStatus("success");
      setMessage(
        selectedService
          ? "اتسجل اهتمامك بالخدمة بنجاح. هنكون على تواصل معاك."
          : "اتسجل اهتمامك بنجاح. هنحتفظ ببياناتك للتواصل معاك بخصوص مدارك.",
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "تعذّر حفظ التسجيل حاليًا.",
      );
    }
  }

  return (
    <form className="early-form" onSubmit={submit}>
      {selectedService && (
        <p className="selected-interest">
          اهتمامك بـ: <strong>{selectedService}</strong>
        </p>
      )}
      <input type="hidden" name="serviceInterest" value={serviceInterest} />
      <div className="form-grid">
        <label>
          اسم المعلّم
          <input name="name" required placeholder="اسمك" autoComplete="name" />
        </label>
        <label>
          رقم واتساب
          <input
            name="phone"
            required
            type="tel"
            placeholder="01xxxxxxxxx"
            dir="ltr"
            autoComplete="tel"
          />
        </label>
      </div>

      <label>
        البريد الإلكتروني <span className="optional">اختياري</span>
        <input
          name="email"
          type="email"
          placeholder="name@example.com"
          dir="ltr"
          autoComplete="email"
        />
      </label>

      <label className="hp-field">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent-field">
        <input name="marketingConsent" type="checkbox" required />
        <span>
          أوافق على استخدام بياناتي للتواصل معي بشأن
          {selectedService ? ` ${selectedService} ` : " خدمات مدارك وتحديثاتها "}
          وفق{" "}
          <a href="/privacy" target="_blank" rel="noreferrer">
            سياسة الخصوصية
          </a>
          . ويمكنني سحب موافقتي في أي وقت.
        </span>
      </label>

      <button className="button primary" disabled={status === "loading"}>
        {status === "loading" ? "جارٍ حفظ التسجيل…" : "سجّل اهتمامك ↖"}
      </button>

      {message && (
        <p className={`form-message ${status}`} role="status">
          {message}
        </p>
      )}
    </form>
  );
}
