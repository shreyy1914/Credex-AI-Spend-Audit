import { AuditInput, AuditResult, Recommendation } from "@/types";

export function runAudit(input: AuditInput): AuditResult {
  let totalMonthlySavings = 0;

  const recommendations: Recommendation[] = [];

  input.tools.forEach((tool) => {
    let monthlySavings = 0;
    let estimatedSpend = tool.cost;
    let recommendedPlan = tool.plan;
    let reason = "Current plan appears optimized.";

    if (tool.plan.toLowerCase() === "team" && tool.seats <= 3) {
      estimatedSpend = 20 * tool.seats;
      monthlySavings = tool.cost - estimatedSpend;
      recommendedPlan = "Plus / Pro";

      reason =
        "Small teams usually don't need collaboration-heavy Team plans.";
    }

    if (
      tool.plan.toLowerCase() === "enterprise" &&
      input.teamSize < 10
    ) {
      estimatedSpend = 30 * tool.seats;
      monthlySavings = tool.cost - estimatedSpend;
      recommendedPlan = "Business / Pro";

      reason =
        "Enterprise plans are generally unnecessary for smaller startups.";
    }

    if (
      input.useCase === "coding" &&
      tool.name.toLowerCase() === "chatgpt"
    ) {
      reason +=
        " Consider GitHub Copilot or Cursor for coding-focused workflows.";
    }

    if (monthlySavings > 0) {
      totalMonthlySavings += monthlySavings;
    }

    recommendations.push({
      tool: tool.name,
      currentSpend: tool.cost,
      recommendedPlan,
      estimatedSpend,
      monthlySavings,
      annualSavings: monthlySavings * 12,
      reason,
    });
  });

  return {
    totalMonthlySavings,
    totalAnnualSavings: totalMonthlySavings * 12,
    recommendations,
  };
}
