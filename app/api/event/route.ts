import { NextResponse } from "next/server";
import { isValidEmail } from "../../../lib/utils";

export async function POST(request: Request) {
  try {
    const {
      name,
      email,
      phone,
      eventType,
      date,
      location,
      attendees,
      budget,
      length,
      description,
      travelRequired,
      consent,
    } = await request.json();

    // Server-side validation
    if (!name?.trim()) return NextResponse.json({ error: "Name is required." }, { status: 400 });
    if (!email?.trim() || !isValidEmail(email)) return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    if (!phone?.trim()) return NextResponse.json({ error: "Phone is required." }, { status: 400 });
    if (!eventType) return NextResponse.json({ error: "Event type is required." }, { status: 400 });
    if (!date) return NextResponse.json({ error: "Date is required." }, { status: 400 });
    if (!location?.trim()) return NextResponse.json({ error: "Location is required." }, { status: 400 });
    if (!attendees || typeof attendees !== "number" || attendees <= 0) {
      return NextResponse.json({ error: "Expected attendance count must be greater than 0." }, { status: 400 });
    }
    if (!budget?.trim()) return NextResponse.json({ error: "Budget is required to evaluate requests." }, { status: 400 });
    if (!length) return NextResponse.json({ error: "Desired session length is required." }, { status: 400 });
    if (!description?.trim()) return NextResponse.json({ error: "Description of lead is required." }, { status: 400 });
    if (!consent) return NextResponse.json({ error: "Booking terms policy must be accepted." }, { status: 400 });

    // ==========================================
    // INTEGRATION POINT: Connect CRM / Airtable / Email Notifications
    // ==========================================
    console.log("[API] Event Request received:", {
      name,
      email,
      phone,
      eventType,
      date,
      location,
      attendees,
      budget,
      length,
      description,
      travelRequired,
    });

    return NextResponse.json({ success: true, message: "Event request submitted successfully." });
  } catch (error) {
    console.error("[API ERROR] Event request:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
