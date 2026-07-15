import { NextResponse } from "next/server";
import { isValidEmail } from "../../../lib/utils";

export async function POST(request: Request) {
  try {
    const { firstName, email } = await request.json();

    if (!firstName || typeof firstName !== "string" || firstName.trim().length === 0) {
      return NextResponse.json({ error: "First name is required." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !isValidEmail(email.trim())) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    }

    // ==========================================
    // INTEGRATION POINT: Connect your email service
    // ==========================================
    // Example (ConvertKit API):
    // const CK_API_KEY = process.env.CONVERTKIT_API_KEY;
    // const CK_FORM_ID = process.env.CONVERTKIT_FORM_ID;
    // await fetch(`https://api.convertkit.com/v3/forms/${CK_FORM_ID}/subscribe`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ api_key: CK_API_KEY, email, first_name: firstName })
    // });

    console.log("[API] Free Meditation signup received:", { firstName, email });

    return NextResponse.json({ success: true, message: "Subscription successful." });
  } catch (error) {
    console.error("[API ERROR] Meditation signup:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
