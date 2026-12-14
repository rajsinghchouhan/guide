import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBusinessScenario,
  calculateInvestmentBreakEven,
  formatINR,
} from './calculations';

test('calculateBusinessScenario accurately models ₹5,000 daily revenue scenario (4 clients x ₹1,250)', () => {
  const result = calculateBusinessScenario({
    clientsPerDay: 4,
    averageServicePrice: 1250,
    workingDaysPerMonth: 26,
    oilAndConsumablesPerClient: 110,
    monthlyRent: 0,
    monthlyUtilitiesAndLaundry: 2500,
    monthlyMarketing: 3000,
    monthlyMisc: 1500,
    therapistCommissionPercent: 0,
  });

  assert.equal(result.dailyRevenue, 5000);
  assert.equal(result.monthlyGrossRevenue, 130000);
  assert.equal(result.monthlyConsumablesCost, 11440); // 4 * 26 * 110
  assert.equal(result.monthlyFixedExpenses, 7000);
  assert.equal(result.totalMonthlyExpenses, 18440);
  assert.equal(result.monthlyNetProfit, 111560);
  assert.equal(result.realisticSlowMonthRevenue, 97500);
  assert.equal(result.realisticSlowMonthNetProfit, 81920);
});

test('calculateBusinessScenario handles zero clients and therapist commission cleanly', () => {
  const result = calculateBusinessScenario({
    clientsPerDay: 0,
    averageServicePrice: 1500,
    workingDaysPerMonth: 26,
    oilAndConsumablesPerClient: 100,
    monthlyRent: 15000,
    monthlyUtilitiesAndLaundry: 3000,
    monthlyMarketing: 2000,
    monthlyMisc: 1000,
    therapistCommissionPercent: 25,
  });

  assert.equal(result.dailyRevenue, 0);
  assert.equal(result.monthlyNetProfit, -21000);
  assert.equal(result.profitMarginPercent, 0);
});

test('calculateInvestmentBreakEven computes realistic payback months and ROI', () => {
  const tier25k = calculateInvestmentBreakEven({
    tierName: '₹25,000 होम सेटअप',
    initialInvestment: 25000,
    expectedClientsPerDay: 3,
    averageTicket: 1100,
    workingDaysPerMonth: 25,
    variableCostPerClient: 100,
    fixedMonthlyCost: 6000,
  });

  assert.equal(tier25k.monthlyRevenue, 82500);
  assert.equal(tier25k.monthlyOperatingCost, 13500);
  assert.equal(tier25k.monthlyNetProfit, 69000);
  assert.equal(tier25k.breakEvenMonths, 0.4);
});

test('formatINR formats Indian lakh/thousand separators cleanly', () => {
  assert.equal(formatINR(5000), '₹5,000');
  assert.equal(formatINR(130000), '₹1,30,000');
  assert.equal(formatINR(-1500), '-₹1,500');
});
