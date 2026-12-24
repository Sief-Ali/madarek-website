import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getMongoClient } from "@/lib/mongodb";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z
    .string()
    .trim()
    .email()
    .max(200)
    .optional()
    .or(z.literal(""))
    .default(""),
  marketingConsent: z.literal("on"),
  serviceInterest: z.string().trim().max(100).optional().default(""),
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
        { error: "راجع الاسم ورقم واتساب والموافقة على استقبال التحديثات." },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const createdAt = new Date();
    const expiresAt = new Date(createdAt);
    expiresAt.setUTCFullYear(expiresAt.getUTCFullYear() + 2);

    const client = await getMongoClient();
    const collection = client
      .db(process.env.MONGODB_DB || "madarek")
      .collection("early_access_signups");

    await collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    const result = await collection.insertOne({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      createdAt,
      expiresAt,
      marketingConsent: true,
      serviceInterest: data.serviceInterest || null,
      marketingConsentAt: createdAt,
      privacyPolicyVersion: PRIVACY_POLICY_VERSION,
      source: "website-early-access",
    });

    // Email notifications are paused until Madarek has a verified sending domain.
    // Re-enable the notification here after configuring the SMTP provider.
    // await sendNotification(subject, message, data.email || undefined);

    return NextResponse.json({
      ok: true,
      id: result.insertedId.toString(),
    });
  } catch (error) {
    console.error("Early access registration failed", error);
    return NextResponse.json(
      { error: "تعذّر حفظ التسجيل حاليًا. حاول تاني بعد شوية." },
      { status: 500 },
    );
  }
}
