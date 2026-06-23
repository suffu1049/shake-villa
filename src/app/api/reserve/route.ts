import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, guests, date, time, requests } = body;

    // Validate required fields
    if (!name || !email || !phone || !guests || !date || !time) {
      return NextResponse.json(
        { error: "All required fields must be filled." },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    // Validate phone (basic)
    const phoneClean = phone.replace(/[\s\-\(\)]/g, "");
    if (phoneClean.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 },
      );
    }

    // Validate date is not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(date);
    if (selectedDate < today) {
      return NextResponse.json(
        { error: "Date must be today or in the future." },
        { status: 400 },
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Return success
    return NextResponse.json(
      {
        success: true,
        message: `Reservation confirmed for ${name} on ${date} at ${time} for ${guests} guest${guests > 1 ? "s" : ""}.`,
        reservation: { id: `RES-${Date.now()}`, name, date, time, guests },
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 },
    );
  }
}
