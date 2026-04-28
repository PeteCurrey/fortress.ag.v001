export const industries = [
  { slug: "fintech", name: "FinTech & Open Banking", risk: "CRITICAL", icon: "Wallet" },
  { slug: "healthcare", name: "Digital Healthcare", risk: "CRITICAL", icon: "Stethoscope" },
  { slug: "legal", name: "Legal Services", risk: "HIGH", icon: "Gavel" },
  { slug: "ecommerce", name: "E-Commerce", risk: "HIGH", icon: "ShoppingBag" },
  { slug: "manufacturing", name: "Smart Manufacturing", risk: "MEDIUM", icon: "Factory" },
  { slug: "education", name: "EdTech & Higher Ed", risk: "MEDIUM", icon: "GraduationCap" },
  { slug: "real-estate", name: "PropTech & Real Estate", risk: "MEDIUM", icon: "Home" },
  { slug: "logistics", name: "Logistics & Supply Chain", risk: "HIGH", icon: "Truck" },
  { slug: "marketing", name: "Creative & AdTech", risk: "LOW", icon: "Megaphone" },
  { slug: "hospitality", name: "Hospitality & Leisure", risk: "LOW", icon: "Coffee" },
  // ... more can be added
];

export const threats = [
  { slug: "phishing", name: "Spear Phishing", code: "T1566", impact: "HIGH" },
  { slug: "ransomware", name: "Ransomware-as-a-Service", code: "T1486", impact: "CRITICAL" },
  { slug: "sql-injection", name: "SQL Injection", code: "T1193", impact: "MEDIUM" },
  { slug: "brute-force", name: "Brute Force", code: "T1110", impact: "HIGH" },
  { slug: "supply-chain", name: "Supply Chain Compromise", code: "T1195", impact: "CRITICAL" },
  { slug: "insider-threat", name: "Insider Threat", code: "T1078", impact: "MEDIUM" },
];
