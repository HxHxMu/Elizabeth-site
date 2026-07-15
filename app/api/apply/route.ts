import { NextResponse } from "next/server";
import { isValidEmail } from "../../../lib/utils";

export async function POST(request: Request) {
  try {
    const { name, email, phone, location, pattern, experience, whyNow, agreements } = await request.json();

    // Server-side validation
    if (!name?.trim()) return NextResponse.json({ error: "Name is required." }, { status: 400 });
    if (!email?.trim() || !isValidEmail(email)) return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    if (!phone?.trim()) return NextResponse.json({ error: "Phone is required." }, { status: 400 });
    if (!location?.trim()) return NextResponse.json({ error: "Location is required." }, { status: 400 });
    if (!pattern?.trim()) return NextResponse.json({ error: "Pattern description is required." }, { status: 400 });
    if (!experience?.trim()) return NextResponse.json({ error: "Experience description is required." }, { status: 400 });
    if (!whyNow?.trim()) return NextResponse.json({ error: "Why Now description is required." }, { status: 400 });

    const { commitDaily, notTherapy, paymentUpfront, completeWithin60Days } = agreements || {};
    if (!commitDaily || !notTherapy || !paymentUpfront || !completeWithin60Days) {
      return NextResponse.json({ error: "All container agreements must be accepted." }, { status: 400 });
    }

    // ==========================================
    // INTEGRATION POINT: Connect CRM / Notion / Airtable / Email Notifications
    // ==========================================
    // Example (Send email notification to Elizabeth via Resend):
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "applications@elizabethandrew.com",
    //   to: "elizabeth@example.com",
    //   subject: `New Aura Reset Application: ${name}`,
    //   html: `<p>Name: ${name}</p><p>Email: ${email}</p>...`
    // });

    console.log("[API] Aura Reset application received:", {
      name,
      email,
      phone,
      location,
      pattern,
      experience,
      whyNow,
      agreements,
    });

    return NextResponse.json({ success: true, message: "Application submitted successfully." });
  } catch (error) {
    console.error("[API ERROR] Aura Reset application:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
