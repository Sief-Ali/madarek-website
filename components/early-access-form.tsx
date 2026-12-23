"use client";

import { FormEvent, useState } from "react";

export function EarlyAccessForm() {
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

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
      setMessage("اتسجل اهتمامك بنجاح. هنحتفظ ببياناتك للتواصل معاك بخصوص تحديثات مدارك.");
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
          أوافق على استخدام بياناتي للتواصل معي بشأن إطلاق خدمات مدارك وتحديثاتها،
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
