import { NextResponse } from "next/server";
import { performDomainScan } from "@/lib/scanning";

export async function POST(request: Request) {
  try {
    const { domain } = await request.json();

    if (!domain || !domain.includes(".")) {
      return NextResponse.json(
        { error: "Invalid domain provided" },
        { status: 400 }
      );
    }

    const results = await performDomainScan(domain);

    // In a real app, we would log this to Supabase here
    // await supabase.from('scans').insert({ domain, results });

    return NextResponse.json(results);
  } catch (error) {
    console.error("Scan error:", error);
    return NextResponse.json(
      { error: "Internal server error during scan" },
      { status: 500 }
    );
  }
}
