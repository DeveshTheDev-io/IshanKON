export type PropertyType = 'apartment' | 'villa' | 'commercial' | 'hospitality';
export type DesignTier = 'essential' | 'signature' | 'turnkey';
export type AddOnId = 'vr_walkthrough' | 'brass_lighting' | 'smart_automation' | 'landscape_court';

export interface EstimatorInput {
  propertyType: PropertyType;
  areaSqFt: number;
  tier: DesignTier;
  addOns: AddOnId[];
}

export interface EstimatorBreakdown {
  areaSqFt: number;
  baseRatePerSqFt: number;
  designAnd3dFee: number;
  civilAndJoinery: number;
  stoneAndFinishes: number;
  lightingAndStyling: number;
  addOnsTotal: number;
  totalMinInr: number;
  totalMaxInr: number;
  estimatedWeeks: number;
}

export const PROPERTY_MULTIPLIERS: Record<PropertyType, number> = {
  apartment: 1.0,
  villa: 1.18,
  commercial: 1.12,
  hospitality: 1.28,
};

export const TIER_RATES_INR_PER_SQFT: Record<DesignTier, number> = {
  essential: 2100,
  signature: 3200,
  turnkey: 4600,
};

export const ADDON_PRICING_INR: Record<AddOnId, { label: string; flatCost: number; perSqFt: number; extraWeeks: number }> = {
  vr_walkthrough: {
    label: '3D Photoreal VR Walkthrough & BIM',
    flatCost: 85000,
    perSqFt: 35,
    extraWeeks: 1,
  },
  brass_lighting: {
    label: 'Custom Brass & Heritage Lantern Lighting',
    flatCost: 140000,
    perSqFt: 65,
    extraWeeks: 2,
  },
  smart_automation: {
    label: 'KNX / Lutron Scene Automation',
    flatCost: 160000,
    perSqFt: 80,
    extraWeeks: 2,
  },
  landscape_court: {
    label: 'Terrace Landscape & Reflecting Water Court',
    flatCost: 220000,
    perSqFt: 55,
    extraWeeks: 3,
  },
};

export function clampAreaSqFt(area: number): number {
  if (!Number.isFinite(area)) return 1500;
  return Math.min(25000, Math.max(400, Math.round(area)));
}

export function calculateProjectEstimate(input: EstimatorInput): EstimatorBreakdown {
  const areaSqFt = clampAreaSqFt(input.areaSqFt);
  const multiplier = PROPERTY_MULTIPLIERS[input.propertyType];
  const baseRate = TIER_RATES_INR_PER_SQFT[input.tier];
  const effectiveRate = Math.round(baseRate * multiplier);

  const coreBudget = areaSqFt * effectiveRate;
  const designAnd3dFee = Math.round(coreBudget * 0.12);
  const civilAndJoinery = Math.round(coreBudget * 0.42);
  const stoneAndFinishes = Math.round(coreBudget * 0.28);
  const lightingAndStyling = coreBudget - designAnd3dFee - civilAndJoinery - stoneAndFinishes;

  let addOnsTotal = 0;
  let extraWeeks = 0;
  const uniqueAddOns = Array.from(new Set(input.addOns));
  for (const id of uniqueAddOns) {
    const addon = ADDON_PRICING_INR[id];
    if (addon) {
      addOnsTotal += addon.flatCost + Math.round(addon.perSqFt * areaSqFt);
      extraWeeks += addon.extraWeeks;
    }
  }

  const totalExact = coreBudget + addOnsTotal;
  const totalMinInr = Math.round(totalExact * 0.94);
  const totalMaxInr = Math.round(totalExact * 1.08);

  const baseWeeks = input.tier === 'essential' ? 10 : input.tier === 'signature' ? 14 : 20;
  const areaFactorWeeks = Math.floor(areaSqFt / 1200) * 2;
  const estimatedWeeks = baseWeeks + areaFactorWeeks + extraWeeks;

  return {
    areaSqFt,
    baseRatePerSqFt: effectiveRate,
    designAnd3dFee,
    civilAndJoinery,
    stoneAndFinishes,
    lightingAndStyling,
    addOnsTotal,
    totalMinInr,
    totalMaxInr,
    estimatedWeeks,
  };
}

export function formatInrCompact(amount: number): string {
  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `₹${crores.toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs.toFixed(1)} L`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export interface ConsultationFormValues {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  notes: string;
}

export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
}

export function validateConsultationForm(values: ConsultationFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid 10-digit contact number.';
  }

  const emailTrimmed = values.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.city.trim() || values.city.trim().length < 2) {
    errors.city = 'Please enter your project city.';
  }

  return errors;
}
