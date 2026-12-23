import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getMongoClient } from "@/lib/mongodb";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(200),
  requestType: z.enum(["as-is", "customized"]),
  specifications: z.string().trim().max(5000).optional().default(""),
  privacyConsent: z.literal("on"),
  website: z.string().optional(),
});

const PRIVACY_POLICY_VERSION = "2026-12-23";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ ok: true });
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "راجع البيانات المدخلة والموافقة على سياسة الخصوصية." },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const createdAt = new Date();
    const expiresAt = new Date(createdAt);
    expiresAt.setUTCFullYear(expiresAt.getUTCFullYear() + 2);

    const record = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      requestType: data.requestType,
      requestTypeLabel:
        data.requestType === "as-is"
          ? "البرنامج بحالته الحالية"
          : "برنامج مخصّص",
      specifications: data.specifications,
      createdAt,
      expiresAt,
      privacyConsent: true,
      privacyConsentAt: createdAt,
      privacyPolicyVersion: PRIVACY_POLICY_VERSION,
      source: "teacher-operations",
    };

    const client = await getMongoClient();
    const collection = client
      .db(process.env.MONGODB_DB || "madarek")
      .collection("app_requests");

    await collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    const result = await collection.insertOne(record);

    // Email notifications are paused until Madarek has a verified sending domain.
    // Re-enable the notification here after configuring the SMTP provider.
    // await sendNotification(subject, emailText, data.email);

    return NextResponse.json({
      ok: true,
      id: result.insertedId.toString(),
    });
  } catch (error) {
    console.error("App request failed", error);
    return NextResponse.json(
      { error: "حصلت مشكلة أثناء حفظ الطلب. حاول تاني بعد شوية." },
      { status: 500 },
    );
  }
}
