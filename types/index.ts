export interface ToolInput {
  name: string;
  plan: string;
  cost: number;
  seats: number;
}

export interface AuditInput {
  tools: ToolInput[];
  teamSize: number;
  useCase: string;
}

export interface Recommendation {
  tool: string;
  currentSpend: number;
  recommendedPlan: string;
  estimatedSpend: number;
  monthlySavings: number;
  annualSavings: number;
  reason: string;
}

export interface AuditResult {
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  recommendations: Recommendation[];
}
