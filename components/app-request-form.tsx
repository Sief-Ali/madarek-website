"use client";

import { FormEvent, useState } from "react";

type Kind = "as-is" | "customized";

export function AppRequestForm() {
  const [kind, setKind] = useState<Kind>("as-is");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form).entries()),
          requestType: kind,
        }),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error);

      setStatus("success");
      setMessage("استلمنا طلبك واتحفظ بنجاح. هنراجعه ونتواصل معاك قريبًا.");
      form.reset();
      setKind("as-is");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "حصلت مشكلة غير متوقعة أثناء حفظ الطلب.",
      );
    }
  }

  return (
    <form className="request-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          اسم المعلّم
          <input name="name" required placeholder="الاسم بالكامل" autoComplete="name" />
        </label>
        <label>
          رقم واتساب
          <input
            name="phone"
            required
            type="tel"
            dir="ltr"
            placeholder="01xxxxxxxxx"
            autoComplete="tel"
          />
        </label>
      </div>

      <label>
        البريد الإلكتروني
        <input
          name="email"
          required
          type="email"
          dir="ltr"
          placeholder="name@example.com"
          autoComplete="email"
        />
      </label>

      <fieldset className="choices">
        <legend>محتاج البرنامج بأي شكل؟</legend>
        <div className="choice-grid">
          <label className="choice">
            <input
              type="radio"
              checked={kind === "as-is"}
              onChange={() => setKind("as-is")}
            />
            <span>
              <b>البرنامج بحالته الحالية</b>
              <small>استخدام النسخة المتاحة بدون تخصيص.</small>
            </span>
          </label>
          <label className="choice">
            <input
              type="radio"
              checked={kind === "customized"}
              onChange={() => setKind("customized")}
            />
            <span>
              <b>برنامج مخصّص لاحتياجي</b>
              <small>عندي تعديلات أو متطلبات إضافية.</small>
            </span>
          </label>
        </div>
      </fieldset>

      {kind === "customized" && (
        <label>
          تفاصيل التخصيص <span className="optional">اختياري — تقدر تسيبه فاضي</span>
          <textarea
            name="specifications"
            placeholder="اكتب أي تفاصيل أو تعديلات محتاجها..."
          />
          <span className="optional">
            من فضلك ما تكتبش بيانات الطلاب أو أي معلومات شخصية حساسة هنا.
          </span>
        </label>
      )}

      <label className="hp-field">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent-field">
        <input name="privacyConsent" type="checkbox" required />
        <span>
          أوافق على معالجة بياناتي للرد على طلبي وفق{" "}
          <a href="/privacy" target="_blank" rel="noreferrer">
            سياسة الخصوصية
          </a>
          .
        </span>
      </label>

      <button className="button primary" disabled={status === "loading"}>
        {status === "loading" ? "جارٍ حفظ الطلب…" : "إرسال طلب البرنامج ↖"}
      </button>

      <small className="request-note">
        إرسال الطلب مش معناه تأكيد الشراء. هنتواصل معاك لتأكيد التفاصيل والتكلفة.
      </small>

      {message && (
        <p className={`form-message ${status}`} role="status">
          {message}
        </p>
      )}
    </form>
  );
}
