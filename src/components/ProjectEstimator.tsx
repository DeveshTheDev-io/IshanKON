import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ADDON_PRICING_INR,
  AddOnId,
  calculateProjectEstimate,
  DesignTier,
  EstimatorBreakdown,
  EstimatorInput,
  formatInrCompact,
  PropertyType,
} from '../utils/estimator';

interface ProjectEstimatorProps {
  onAttachEstimate: (summaryText: string, breakdown: EstimatorBreakdown, input: EstimatorInput) => void;
}

const PROPERTY_OPTIONS: Array<{ id: PropertyType; label: string }> = [
  { id: 'apartment', label: 'Apartment / Penthouse' },
  { id: 'villa', label: 'Turnkey Villa' },
  { id: 'commercial', label: 'Executive Office' },
  { id: 'hospitality', label: 'Boutique Gallery' },
];

const TIER_OPTIONS: Array<{ id: DesignTier; label: string; subtitle: string }> = [
  { id: 'essential', label: 'Essential Modern', subtitle: 'Clean minimalist joinery & matte finishes' },
  { id: 'signature', label: 'Signature Bespoke', subtitle: 'Vein-cut travertine, Burma teak & 3D BIM' },
  { id: 'turnkey', label: 'Architectural Turnkey', subtitle: 'End-to-end civil, custom brass & art styling' },
];

export function ProjectEstimator({ onAttachEstimate }: ProjectEstimatorProps) {
  const [propertyType, setPropertyType] = useState<PropertyType>('villa');
  const [areaSqFt, setAreaSqFt] = useState<number>(3600);
  const [tier, setTier] = useState<DesignTier>('signature');
  const [addOns, setAddOns] = useState<AddOnId[]>(['vr_walkthrough']);
  const [attachedNotice, setAttachedNotice] = useState<boolean>(false);

  const input: EstimatorInput = useMemo(
    () => ({ propertyType, areaSqFt, tier, addOns }),
    [propertyType, areaSqFt, tier, addOns]
  );

  const estimate = useMemo(() => calculateProjectEstimate(input), [input]);

  const toggleAddOn = (id: AddOnId) => {
    setAttachedNotice(false);
    setAddOns((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleAttach = () => {
    const propLabel = PROPERTY_OPTIONS.find((p) => p.id === propertyType)?.label ?? propertyType;
    const tierLabel = TIER_OPTIONS.find((t) => t.id === tier)?.label ?? tier;
    const summary = `${propLabel} · ${estimate.areaSqFt.toLocaleString('en-IN')} sq.ft · ${tierLabel} (${formatInrCompact(estimate.totalMinInr)} – ${formatInrCompact(estimate.totalMaxInr)}, ~${estimate.estimatedWeeks} weeks)`;
    onAttachEstimate(summary, estimate, input);
    setAttachedNotice(true);
  };

  const totalCore =
    estimate.designAnd3dFee +
    estimate.civilAndJoinery +
    estimate.stoneAndFinishes +
    estimate.lightingAndStyling;

  const phaseItems = [
    { label: '3D BIM & Architectural Design', amount: estimate.designAnd3dFee },
    { label: 'Civil, Ceiling & Precision Joinery', amount: estimate.civilAndJoinery },
    { label: 'Travertine, Timber & Stone Craft', amount: estimate.stoneAndFinishes },
    { label: 'Lighting, Brass & Final Styling', amount: estimate.lightingAndStyling },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left Configuration Controls */}
      <div className="lg:col-span-7 rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] p-6 sm:p-8 space-y-7">
        {/* Property Type */}
        <div>
          <div className="text-xs font-semibold text-[#5B5247] mb-3">01. Space Typology</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PROPERTY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPropertyType(opt.id);
                  setAttachedNotice(false);
                }}
                className={`px-3 py-2.5 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                  propertyType === opt.id
                    ? 'bg-[#171411] text-[#FAF7F2]'
                    : 'bg-[#FAF7F2] text-[#3A332B] border border-[#DDD4C4] hover:border-[#B5812D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Area Sq Ft */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-2">
            <label htmlFor="estimator-area-range" className="text-xs font-semibold text-[#5B5247]">
              02. Carpet / Built-Up Area
            </label>
            <div className="flex items-center gap-2">
              <input
                aria-label="Area in square feet"
                type="number"
                min={400}
                max={25000}
                step={100}
                value={areaSqFt}
                onChange={(e) => {
                  setAreaSqFt(Number(e.target.value));
                  setAttachedNotice(false);
                }}
                className="w-24 rounded-md border border-[#D4C9B8] bg-[#FAF7F2] px-2.5 py-1 text-right font-mono text-sm tabular-nums text-[#171411]"
              />
              <span className="text-xs font-mono text-[#6B6155]">sq.ft</span>
            </div>
          </div>
          <input
            id="estimator-area-range"
            type="range"
            min={600}
            max={12000}
            step={100}
            value={Math.min(12000, Math.max(600, areaSqFt))}
            onChange={(e) => {
              setAreaSqFt(Number(e.target.value));
              setAttachedNotice(false);
            }}
            className="w-full accent-[#B5812D] cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[11px] font-mono tabular-nums text-[#7A7064]">
            <span>600 sq.ft</span>
            <span>6,000 sq.ft</span>
            <span>12,000 sq.ft</span>
          </div>
        </div>

        {/* Finish Tier */}
        <div>
          <div className="text-xs font-semibold text-[#5B5247] mb-3">03. Specification Tier</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TIER_OPTIONS.map((t) => {
              const active = tier === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTier(t.id);
                    setAttachedNotice(false);
                  }}
                  className={`p-4 rounded-xl text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171411] text-[#FAF7F2]'
                      : 'bg-[#FAF7F2] text-[#171411] border border-[#DDD4C4] hover:border-[#B5812D]'
                  }`}
                >
                  <div className="text-sm font-semibold">{t.label}</div>
                  <div className={`mt-1 text-xs leading-snug ${active ? 'text-[#C8BCA9]' : 'text-[#6B6155]'}`}>
                    {t.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Specialized Scopes */}
        <div>
          <div className="text-xs font-semibold text-[#5B5247] mb-3">04. Specialized Architectural Scopes</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(Object.keys(ADDON_PRICING_INR) as AddOnId[]).map((id) => {
              const selected = addOns.includes(id);
              const item = ADDON_PRICING_INR[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleAddOn(id)}
                  aria-pressed={selected}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#171411] text-[#FAF7F2]'
                      : 'bg-[#FAF7F2] text-[#3A332B] border border-[#DDD4C4] hover:border-[#B5812D]'
                  }`}
                >
                  <span className="font-medium">{item.label}</span>
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                      selected ? 'bg-[#C8923A] text-[#171411]' : 'border border-[#C9BEAE]'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Live Investment Dossier */}
      <div className="lg:col-span-5 rounded-2xl bg-[#171411] text-[#FAF7F2] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 text-xs text-[#C8BCA9] border-b border-[#2D251C] pb-4">
            <span>Turnkey Investment Guidance</span>
            <span className="font-mono tabular-nums text-[#E6BA66]">
              ~{estimate.estimatedWeeks} Weeks Delivery
            </span>
          </div>

          <div className="mt-6">
            <div className="text-xs text-[#A89C8B]">Estimated Project Budget Range</div>
            <div
              className="mt-1 font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#FAF7F2]"
              data-testid="estimate-range-output"
            >
              {formatInrCompact(estimate.totalMinInr)} – {formatInrCompact(estimate.totalMaxInr)}
            </div>
            <div className="mt-1 text-xs font-mono tabular-nums text-[#C8BCA9]">
              Base Specification Rate: ₹{estimate.baseRatePerSqFt.toLocaleString('en-IN')} / sq.ft · {estimate.areaSqFt.toLocaleString('en-IN')} sq.ft
            </div>
          </div>

          {/* Itemized Phase Breakdown */}
          <div className="mt-7 space-y-3.5">
            {phaseItems.map((phase) => {
              const pct = totalCore > 0 ? Math.round((phase.amount / totalCore) * 100) : 0;
              return (
                <div key={phase.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#D8CEBE]">{phase.label}</span>
                    <span className="font-mono tabular-nums text-[#FAF7F2]">
                      {formatInrCompact(phase.amount)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#2A221A] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#C8923A] transition-all duration-200"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}

            {estimate.addOnsTotal > 0 && (
              <div className="pt-2 border-t border-[#2D251C] flex items-center justify-between text-xs">
                <span className="text-[#E6BA66]">Selected Specialized Scopes ({addOns.length})</span>
                <span className="font-mono tabular-nums text-[#E6BA66]">
                  +{formatInrCompact(estimate.addOnsTotal)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#2D251C]">
          <button
            type="button"
            onClick={handleAttach}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#C8923A] px-5 py-3 text-sm font-semibold text-[#171411] hover:bg-[#D9A34A] transition-colors cursor-pointer"
          >
            <span>{attachedNotice ? 'Estimate Attached to Consultation Brief' : 'Attach Estimate & Book Consultation'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="mt-2.5 text-[11px] text-[#A89C8B] text-center">
            Indicative guidance prior to laser site measurement and BOQ freeze.
          </p>
        </div>
      </div>
    </div>
  );
}
