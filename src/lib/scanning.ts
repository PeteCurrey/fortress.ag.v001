export interface ScanResult {
  domain: string;
  timestamp: string;
  score: number;
  vulnerabilities: Array<{
    id: string;
    severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    title: string;
    description: string;
  }>;
  compliance: {
    cyberEssentials: boolean;
    gdpr: boolean;
  };
}

export async function performDomainScan(domain: string): Promise<ScanResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 3500));

  const mockVulnerabilities = [
    {
      id: "V-001",
      severity: "HIGH" as const,
      title: "Exposed Database Port",
      description: "PostgreSQL port 5432 is accessible from the public internet.",
    },
    {
      id: "V-002",
      severity: "CRITICAL" as const,
      title: "Outdated TLS Version",
      description: "Server supports TLS 1.0/1.1 which are deprecated and insecure.",
    },
    {
      id: "V-003",
      severity: "MEDIUM" as const,
      title: "Missing Security Headers",
      description: "HSTS and Content-Security-Policy headers are not configured.",
    },
    {
      id: "V-004",
      severity: "LOW" as const,
      title: "Information Disclosure",
      description: "Server header reveals specific version numbers (nginx/1.18.0).",
    },
  ];

  // Randomly select 2-3 vulnerabilities
  const selectedVulnerabilities = mockVulnerabilities
    .sort(() => 0.5 - Math.random())
    .slice(0, Math.floor(Math.random() * 2) + 2);

  const score = Math.max(30, Math.floor(100 - selectedVulnerabilities.length * 15 - Math.random() * 10));

  return {
    domain,
    timestamp: new Date().toISOString(),
    score,
    vulnerabilities: selectedVulnerabilities,
    compliance: {
      cyberEssentials: Math.random() > 0.5,
      gdpr: Math.random() > 0.3,
    },
  };
}
