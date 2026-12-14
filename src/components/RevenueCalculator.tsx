import { useMemo, useState } from 'react';
import type { Language } from '../types/ebook';
import {
  calculateBusinessScenario,
  calculateInvestmentBreakEven,
  formatINR,
  type DailyScenarioInput,
} from '../utils/calculations';

interface PresetModel {
  id: string;
  labelHi: string;
  labelEn: string;
  investment: number;
  config: DailyScenarioInput;
}

const PRESETS: PresetModel[] = [
  {
    id: '5k',
    labelHi: '₹5,000 माइक्रो',
    labelEn: '₹5,000 Micro Starter',
    investment: 5000,
    config: {
      clientsPerDay: 2,
      averageServicePrice: 550,
      workingDaysPerMonth: 24,
      oilAndConsumablesPerClient: 60,
      monthlyRent: 0,
      monthlyUtilitiesAndLaundry: 900,
      monthlyMarketing: 600,
      monthlyMisc: 500,
      therapistCommissionPercent: 0,
    },
  },
  {
    id: '10k',
    labelHi: '₹10,000 होम बेसिक',
    labelEn: '₹10,000 Home Basic',
    investment: 10000,
    config: {
      clientsPerDay: 3,
      averageServicePrice: 750,
      workingDaysPerMonth: 25,
      oilAndConsumablesPerClient: 80,
      monthlyRent: 0,
      monthlyUtilitiesAndLaundry: 1500,
      monthlyMarketing: 1500,
      monthlyMisc: 1000,
      therapistCommissionPercent: 0,
    },
  },
  {
    id: '25k',
    labelHi: '₹25,000 प्रोफेशनल होम (₹5K/दिन लक्ष्य)',
    labelEn: '₹25,000 Pro Home (₹5K/Day Target)',
    investment: 25000,
    config: {
      clientsPerDay: 4,
      averageServicePrice: 1250,
      workingDaysPerMonth: 26,
      oilAndConsumablesPerClient: 110,
      monthlyRent: 0,
      monthlyUtilitiesAndLaundry: 2500,
      monthlyMarketing: 3000,
      monthlyMisc: 1500,
      therapistCommissionPercent: 0,
    },
  },
  {
    id: '50k',
    labelHi: '₹50,000 प्रीमियम रूम',
    labelEn: '₹50,000 Premium Room',
    investment: 50000,
    config: {
      clientsPerDay: 4,
      averageServicePrice: 1450,
      workingDaysPerMonth: 26,
      oilAndConsumablesPerClient: 130,
      monthlyRent: 0,
      monthlyUtilitiesAndLaundry: 3500,
      monthlyMarketing: 4500,
      monthlyMisc: 2000,
      therapistCommissionPercent: 0,
    },
  },
  {
    id: '1l',
    labelHi: '₹1,00,000 छोटा स्टूडियो',
    labelEn: '₹1,00,000 Small Studio',
    investment: 100000,
    config: {
      clientsPerDay: 5,
      averageServicePrice: 1350,
      workingDaysPerMonth: 26,
      oilAndConsumablesPerClient: 120,
      monthlyRent: 18000,
      monthlyUtilitiesAndLaundry: 5500,
      monthlyMarketing: 6000,
      monthlyMisc: 3000,
      therapistCommissionPercent: 18,
    },
  },
];

export function RevenueCalculator({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  const [selectedPresetId, setSelectedPresetId] = useState<string>('25k');
  const [investment, setInvestment] = useState<number>(25000);
  const [input, setInput] = useState<DailyScenarioInput>(PRESETS[2].config);

  const applyPreset = (preset: PresetModel) => {
    setSelectedPresetId(preset.id);
    setInvestment(preset.investment);
    setInput(preset.config);
  };

  const result = useMemo(() => calculateBusinessScenario(input), [input]);
  const breakEven = useMemo(
    () =>
      calculateInvestmentBreakEven({
        tierName: selectedPresetId,
        initialInvestment: investment,
        expectedClientsPerDay: input.clientsPerDay,
        averageTicket: input.averageServicePrice,
        workingDaysPerMonth: input.workingDaysPerMonth,
        variableCostPerClient:
          input.oilAndConsumablesPerClient +
          (input.averageServicePrice * input.therapistCommissionPercent) / 100,
        fixedMonthlyCost:
          input.monthlyRent +
          input.monthlyUtilitiesAndLaundry +
          input.monthlyMarketing +
          input.monthlyMisc,
      }),
    [selectedPresetId, investment, input]
  );

  return (
    <section id="calculator" className="scroll-mt-20 border-b border-[#D6CEBE] bg-[#F3EFE7] py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 border-b border-[#D6CEBE] pb-6">
          <div className="text-xs font-semibold tracking-wider text-[#78350F]">
            {isEn
              ? 'Based on Chapters 12 & 13 · Interactive Financial Model'
              : 'अध्याय 12 और 13 पर आधारित · इंटरैक्टिव वित्तीय मॉडल'}
          </div>
          <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917]">
            {isEn
              ? 'Daily ₹5,000 Target, Expenses & Break-Even Calculator'
              : 'दैनिक ₹5,000 लक्ष्य, खर्च एवं ब्रेक-ईवन कैलकुलेटर'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            {isEn
              ? 'Adjust your startup budget, daily bookings, and rent to inspect realistic monthly gross revenue, operating costs, and a 75% Slow-Month Buffer net profit estimate.'
              : 'अपनी पूंजी, ग्राहकों की संख्या और शहर के किराए के अनुसार यथार्थवादी मासिक राजस्व, संचालन खर्च और 75% धीमे-महीने (Slow-Month Buffer) का शुद्ध मुनाफा जांचें।'}
          </p>
        </div>

        {/* Budget tier presets */}
        <div className="mb-6 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedPresetId === p.id
                  ? 'bg-[#3D5A47] text-[#FBF9F5]'
                  : 'border border-[#D6CEBE] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#E3EBE5]'
              }`}
            >
              {isEn ? p.labelEn : p.labelHi}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-5 rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {isEn ? 'Initial Startup Capital (₹)' : 'प्रारंभिक निवेश पूंजी (₹)'}
                </span>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {isEn ? 'Working Days per Month' : 'कार्य दिवस प्रति माह (दिन)'}
                </span>
                <input
                  type="number"
                  min={1}
                  max={31}
                  value={input.workingDaysPerMonth}
                  onChange={(e) =>
                    setInput({ ...input, workingDaysPerMonth: Number(e.target.value) || 0 })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <div className="flex justify-between text-xs font-semibold text-[#1C1917]">
                <span>{isEn ? 'Average Clients per Day' : 'औसत ग्राहक प्रतिदिन'}</span>
                <span className="tabular-nums text-[#3D5A47]">
                  {input.clientsPerDay} {isEn ? 'clients/day' : 'ग्राहक/दिन'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={input.clientsPerDay}
                onChange={(e) => setInput({ ...input, clientsPerDay: Number(e.target.value) })}
                className="mt-2 w-full accent-[#3D5A47]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-semibold text-[#1C1917]">
                <span>
                  {isEn ? 'Average Service Fee (Ticket ₹)' : 'औसत सेवा शुल्क (Average Ticket ₹)'}
                </span>
                <span className="tabular-nums text-[#3D5A47]">
                  {formatINR(input.averageServicePrice)}
                </span>
              </div>
              <input
                type="range"
                min={400}
                max={2500}
                step={50}
                value={input.averageServicePrice}
                onChange={(e) =>
                  setInput({ ...input, averageServicePrice: Number(e.target.value) })
                }
                className="mt-2 w-full accent-[#3D5A47]"
              />
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {isEn ? 'Oil & Disposables / Client (₹)' : 'तेल व डिस्पोजेबल / ग्राहक (₹)'}
                </span>
                <input
                  type="number"
                  min={0}
                  value={input.oilAndConsumablesPerClient}
                  onChange={(e) =>
                    setInput({ ...input, oilAndConsumablesPerClient: Number(e.target.value) || 0 })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {isEn ? 'Monthly Rent (₹0 at Home)' : 'मासिक किराया (होम में ₹0)'}
                </span>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={input.monthlyRent}
                  onChange={(e) =>
                    setInput({ ...input, monthlyRent: Number(e.target.value) || 0 })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {isEn ? 'Power, Laundry & Marketing (₹/mo)' : 'बिजली, लॉन्ड्री व मार्केटिंग (₹/माह)'}
                </span>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={
                    input.monthlyUtilitiesAndLaundry + input.monthlyMarketing + input.monthlyMisc
                  }
                  onChange={(e) => {
                    const total = Math.max(0, Number(e.target.value) || 0);
                    setInput({
                      ...input,
                      monthlyUtilitiesAndLaundry: Math.round(total * 0.4),
                      monthlyMarketing: Math.round(total * 0.4),
                      monthlyMisc: Math.round(total * 0.2),
                    });
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#1C1917]">
                  {isEn ? 'Assistant Staff Commission (%)' : 'सहायक स्टाफ कमीशन (%)'}
                </span>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={input.therapistCommissionPercent}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      therapistCommissionPercent: Number(e.target.value) || 0,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="flex flex-col justify-between rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] p-6 lg:col-span-6">
            <div>
              <div className="text-xs font-semibold text-[#78350F]">
                {isEn
                  ? 'Target Scenario Output (Educational Model)'
                  : 'अनुमानित परिदृश्य परिणाम (Target Scenario Output)'}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#3D5A47] bg-[#E3EBE5] p-4">
                  <div className="text-xs text-[#3D5A47]">
                    {isEn ? 'Target Daily Gross Revenue' : 'दैनिक सकल राजस्व लक्ष्य'}
                  </div>
                  <div className="font-editorial mt-1 text-3xl font-bold tabular-nums text-[#1C1917]">
                    {formatINR(result.dailyRevenue)}
                  </div>
                  <div className="mt-1 text-xs text-[#44403C]">
                    {input.clientsPerDay} {isEn ? 'clients' : 'ग्राहक'} ×{' '}
                    {formatINR(input.averageServicePrice)}
                  </div>
                </div>

                <div className="rounded-xl border border-[#B89146] bg-[#F7EEDB] p-4">
                  <div className="text-xs text-[#78350F]">
                    {isEn ? 'Monthly Net Profit (100% Occupancy)' : 'मासिक शुद्ध मुनाफा (100% स्तर)'}
                  </div>
                  <div className="font-editorial mt-1 text-3xl font-bold tabular-nums text-[#1C1917]">
                    {formatINR(result.monthlyNetProfit)}
                  </div>
                  <div className="mt-1 text-xs tabular-nums text-[#44403C]">
                    {isEn ? 'Margin' : 'मार्जिन'}: {result.profitMarginPercent}%
                  </div>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-[#E5DFD3] text-sm tabular-nums">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">
                    {isEn
                      ? `Monthly Gross Revenue (${input.workingDaysPerMonth} days)`
                      : `मासिक सकल राजस्व (${input.workingDaysPerMonth} दिन)`}
                  </dt>
                  <dd className="font-semibold text-[#1C1917]">
                    {formatINR(result.monthlyGrossRevenue)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">
                    {isEn
                      ? 'Total Monthly Expenses (Supplies + Fixed + Staff)'
                      : 'कुल मासिक खर्च (सामग्री + फिक्स्ड + स्टाफ)'}
                  </dt>
                  <dd className="font-semibold text-[#9A3412]">
                    - {formatINR(result.totalMonthlyExpenses)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="font-medium text-[#1C1917]">
                    {isEn
                      ? 'Slow Month (75% Occupancy) Realistic Net Profit'
                      : 'धीमे माह (75% ऑक्यूपेंसी) यथार्थवादी शुद्ध लाभ'}
                  </dt>
                  <dd className="font-bold text-[#3D5A47]">
                    {formatINR(result.realisticSlowMonthNetProfit)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">
                    {isEn
                      ? 'Estimated Break-Even Period (Capital Payback)'
                      : 'अनुमानित ब्रेक-ईवन अवधि (निवेश वापसी)'}
                  </dt>
                  <dd className="font-bold text-[#78350F]">
                    {breakEven.breakEvenMonths !== null
                      ? isEn
                        ? `${breakEven.breakEvenMonths} months`
                        : `${breakEven.breakEvenMonths} महीने`
                      : isEn
                        ? 'Negative margin'
                        : 'लाभ नकारात्मक है'}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] p-3 text-xs leading-relaxed text-[#57534E]">
              {isEn
                ? 'Disclaimer: This calculator is strictly an educational planning simulation. Actual income depends on daily booking consistency, seasonal demand, and local operating expenses.'
                : 'अस्वीकरण: यह कैलकुलेटर केवल योजना व शैक्षिक सिमुलेशन के लिए है। वास्तविक आय ग्राहक संख्या, मौसमी मांग और आपके स्थानीय खर्चों पर निर्भर करेगी।'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
