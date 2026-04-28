import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, domain } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Invalid email provided" },
        { status: 400 }
      );
    }

    console.log(`[LEAD CAPTURED] Email: ${email}, Domain: ${domain}`);

    // In a real app, save to Supabase
    // await supabase.from('leads').insert({ email, domain });

    return NextResponse.json({ success: true, message: "Report dispatched" });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
