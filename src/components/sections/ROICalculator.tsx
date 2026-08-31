import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calculator, ArrowUpRight } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";

const LEAD_UPLIFT = 1.25;
const CONVERSION_UPLIFT = 1.3;

function formatCurrency(value: number) {
  if (!isFinite(value)) return "$0";
  return `$${Math.round(value).toLocaleString()}`;
}

export default function ROICalculator() {
  const [budget, setBudget] = useState(2000);
  const [orderValue, setOrderValue] = useState(150);
  const [conversionRate, setConversionRate] = useState(2.5);
  const [visitors, setVisitors] = useState(4000);

  const results = useMemo(() => {
    const safeBudget = Math.max(budget, 0);
    const safeOrderValue = Math.max(orderValue, 0);
    const safeConversion = Math.min(Math.max(conversionRate, 0), 100);
    const safeVisitors = Math.max(visitors, 0);

    const baselineCustomers = safeVisitors * (safeConversion / 100);
    const baselineRevenue = baselineCustomers * safeOrderValue;

    const potentialLeads = safeVisitors * LEAD_UPLIFT;
    const projectedConversion = Math.min(safeConversion * CONVERSION_UPLIFT, 100);
    const potentialCustomers = potentialLeads * (projectedConversion / 100);
    const estimatedRevenue = potentialCustomers * safeOrderValue;
    const estimatedROAS = safeBudget > 0 ? estimatedRevenue / safeBudget : 0;
    const growth =
      baselineRevenue > 0 ? ((estimatedRevenue - baselineRevenue) / baselineRevenue) * 100 : 0;

    return {
      potentialLeads: Math.round(potentialLeads),
      potentialCustomers: Math.round(potentialCustomers),
      estimatedRevenue,
      estimatedROAS,
      growth,
    };
  }, [budget, orderValue, conversionRate, visitors]);

  return (
    <section id="roi-calculator" className="section">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="ROI Calculator"
          title="How much could your marketing generate?"
          description="Plug in your numbers and see a projected outcome based on optimized targeting, funnel, and conversion improvements."
        />

        <Reveal delay={120}>
          <div className="card mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-0 overflow-hidden lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-2 text-accent-300">
                <Calculator size={18} />
                <span className="text-sm font-semibold">Your Inputs</span>
              </div>

              <div className="mt-6 space-y-5">
                <SliderField
                  label="Monthly advertising budget"
                  value={budget}
                  onChange={setBudget}
                  min={100}
                  max={50000}
                  step={100}
                  format={(v) => `$${v.toLocaleString()}`}
                />
                <SliderField
                  label="Average order / service value"
                  value={orderValue}
                  onChange={setOrderValue}
                  min={10}
                  max={5000}
                  step={10}
                  format={(v) => `$${v.toLocaleString()}`}
                />
                <SliderField
                  label="Current conversion rate"
                  value={conversionRate}
                  onChange={setConversionRate}
                  min={0.1}
                  max={20}
                  step={0.1}
                  format={(v) => `${v.toFixed(1)}%`}
                />
                <SliderField
                  label="Monthly visitors / leads"
                  value={visitors}
                  onChange={setVisitors}
                  min={100}
                  max={100000}
                  step={100}
                  format={(v) => v.toLocaleString()}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between bg-gradient-to-br from-accent-700/40 via-ink-800 to-ink-800 p-8 sm:p-10">
              <div>
                <p className="text-sm font-semibold text-white/70">Your Projected Outcome</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <Stat label="Potential Leads" value={results.potentialLeads.toLocaleString()} />
                  <Stat label="Potential Customers" value={results.potentialCustomers.toLocaleString()} />
                  <Stat label="Estimated Revenue" value={formatCurrency(results.estimatedRevenue)} />
                  <Stat label="Estimated ROAS" value={`${results.estimatedROAS.toFixed(1)}x`} />
                </div>
                <div className="mt-4 rounded-xl border border-mint-500/20 bg-mint-500/[0.08] px-4 py-3">
                  <p className="text-xs text-white/60">Potential Growth</p>
                  <p className="text-xl font-extrabold text-mint-500">
                    +{Math.max(results.growth, 0).toFixed(0)}%
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/booking" className="btn-primary w-full">
                  Get My Custom Growth Plan
                  <ArrowUpRight size={16} />
                </Link>
                <p className="mt-4 text-[11px] leading-relaxed text-white/40">
                  These calculations are estimates for planning purposes and are not guaranteed results.
                  Actual performance depends on your market, offer, and execution.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-2xl font-extrabold text-white">{value}</p>
      <p className="mt-1 text-xs text-white/50">{label}</p>
    </div>
  );
}

function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="field-label mb-0">{label}</label>
        <span className="text-sm font-semibold text-accent-300">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-accent-500"
        aria-label={label}
      />
    </div>
  );
}
