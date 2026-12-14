export interface DailyScenarioInput {
  clientsPerDay: number;
  averageServicePrice: number;
  workingDaysPerMonth: number;
  oilAndConsumablesPerClient: number;
  monthlyRent: number;
  monthlyUtilitiesAndLaundry: number;
  monthlyMarketing: number;
  monthlyMisc: number;
  therapistCommissionPercent: number;
}

export interface DailyScenarioResult {
  dailyRevenue: number;
  monthlyGrossRevenue: number;
  monthlyConsumablesCost: number;
  monthlyTherapistCommission: number;
  monthlyFixedExpenses: number;
  totalMonthlyExpenses: number;
  monthlyNetProfit: number;
  profitMarginPercent: number;
  dailyNetProfit: number;
  realisticSlowMonthRevenue: number;
  realisticSlowMonthNetProfit: number;
}

export interface InvestmentTierInput {
  tierName: string;
  initialInvestment: number;
  expectedClientsPerDay: number;
  averageTicket: number;
  workingDaysPerMonth: number;
  variableCostPerClient: number;
  fixedMonthlyCost: number;
}

export interface InvestmentTierResult {
  tierName: string;
  initialInvestment: number;
  monthlyRevenue: number;
  monthlyOperatingCost: number;
  monthlyNetProfit: number;
  breakEvenMonths: number | null;
  annualRoiPercent: number;
}

export function calculateBusinessScenario(input: DailyScenarioInput): DailyScenarioResult {
  const clients = Math.max(0, input.clientsPerDay);
  const price = Math.max(0, input.averageServicePrice);
  const days = Math.max(0, Math.min(31, input.workingDaysPerMonth));
  const consumablesPerClient = Math.max(0, input.oilAndConsumablesPerClient);
  const commissionRate = Math.max(0, Math.min(100, input.therapistCommissionPercent)) / 100;

  const dailyRevenue = Math.round(clients * price);
  const monthlyGrossRevenue = Math.round(dailyRevenue * days);
  const monthlyClients = clients * days;

  const monthlyConsumablesCost = Math.round(monthlyClients * consumablesPerClient);
  const monthlyTherapistCommission = Math.round(monthlyGrossRevenue * commissionRate);
  const monthlyFixedExpenses = Math.round(
    Math.max(0, input.monthlyRent) +
      Math.max(0, input.monthlyUtilitiesAndLaundry) +
      Math.max(0, input.monthlyMarketing) +
      Math.max(0, input.monthlyMisc)
  );

  const totalMonthlyExpenses =
    monthlyConsumablesCost + monthlyTherapistCommission + monthlyFixedExpenses;
  const monthlyNetProfit = monthlyGrossRevenue - totalMonthlyExpenses;
  const dailyNetProfit = days > 0 ? Math.round(monthlyNetProfit / days) : 0;
  const profitMarginPercent =
    monthlyGrossRevenue > 0
      ? Number(((monthlyNetProfit / monthlyGrossRevenue) * 100).toFixed(1))
      : 0;

  // Slow-month realistic sensitivity: 75% occupancy (e.g., off-peak weeks, festivals, rain)
  const slowFactor = 0.75;
  const realisticSlowMonthRevenue = Math.round(monthlyGrossRevenue * slowFactor);
  const slowConsumables = Math.round(monthlyConsumablesCost * slowFactor);
  const slowCommission = Math.round(realisticSlowMonthRevenue * commissionRate);
  const realisticSlowMonthNetProfit =
    realisticSlowMonthRevenue - (slowConsumables + slowCommission + monthlyFixedExpenses);

  return {
    dailyRevenue,
    monthlyGrossRevenue,
    monthlyConsumablesCost,
    monthlyTherapistCommission,
    monthlyFixedExpenses,
    totalMonthlyExpenses,
    monthlyNetProfit,
    profitMarginPercent,
    dailyNetProfit,
    realisticSlowMonthRevenue,
    realisticSlowMonthNetProfit,
  };
}

export function calculateInvestmentBreakEven(input: InvestmentTierInput): InvestmentTierResult {
  const monthlyClients = Math.max(0, input.expectedClientsPerDay) * Math.max(0, input.workingDaysPerMonth);
  const monthlyRevenue = Math.round(monthlyClients * Math.max(0, input.averageTicket));
  const monthlyOperatingCost = Math.round(
    monthlyClients * Math.max(0, input.variableCostPerClient) + Math.max(0, input.fixedMonthlyCost)
  );
  const monthlyNetProfit = monthlyRevenue - monthlyOperatingCost;

  const breakEvenMonths =
    monthlyNetProfit > 0
      ? Number((Math.max(0, input.initialInvestment) / monthlyNetProfit).toFixed(1))
      : null;

  const annualRoiPercent =
    input.initialInvestment > 0
      ? Number((((monthlyNetProfit * 12) / input.initialInvestment) * 100).toFixed(1))
      : 0;

  return {
    tierName: input.tierName,
    initialInvestment: input.initialInvestment,
    monthlyRevenue,
    monthlyOperatingCost,
    monthlyNetProfit,
    breakEvenMonths,
    annualRoiPercent,
  };
}

export function formatINR(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(Math.round(amount));
  return `${sign}₹${abs.toLocaleString('en-IN')}`;
}
