import { NextResponse } from "next/server";

const locations = ["London, UK", "Manchester, UK", "Bristol, UK", "Glasgow, UK", "Leeds, UK", "Birmingham, UK"];
const types = ["PHISHING", "RANSOMWARE", "SQL-INJECTION", "BRUTE-FORCE", "ZERO-DAY", "XSS-ATTACK"];
const statuses = ["BLOCKED", "MITIGATED", "LOGGED", "FILTERED", "ANALYZING"];
const risks = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

export async function GET() {
  const threats = Array.from({ length: 6 }).map((_, i) => ({
    id: `T-${Math.floor(Math.random() * 900) + 100}`,
    type: types[Math.floor(Math.random() * types.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    risk: risks[Math.floor(Math.random() * risks.length)],
  }));

  return NextResponse.json(threats);
}
