import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProjectEstimate,
  clampAreaSqFt,
  formatInrCompact,
  validateConsultationForm,
} from './estimator';

test('clampAreaSqFt enforces architectural bounds', () => {
  assert.equal(clampAreaSqFt(120), 400);
  assert.equal(clampAreaSqFt(50000), 25000);
  assert.equal(clampAreaSqFt(Number.NaN), 1500);
  assert.equal(clampAreaSqFt(3200.4), 3200);
});

test('calculateProjectEstimate allocates core budget consistently across phases', () => {
  const result = calculateProjectEstimate({
    propertyType: 'villa',
    areaSqFt: 4000,
    tier: 'signature',
    addOns: [],
  });

  const phaseSum =
    result.designAnd3dFee +
    result.civilAndJoinery +
    result.stoneAndFinishes +
    result.lightingAndStyling;

  assert.equal(result.areaSqFt, 4000);
  assert.equal(phaseSum, result.areaSqFt * result.baseRatePerSqFt);
  assert.ok(result.totalMinInr < result.totalMaxInr);
  assert.equal(result.addOnsTotal, 0);
});

test('calculateProjectEstimate incorporates unique add-ons without double counting', () => {
  const single = calculateProjectEstimate({
    propertyType: 'apartment',
    areaSqFt: 2000,
    tier: 'turnkey',
    addOns: ['vr_walkthrough', 'brass_lighting'],
  });

  const duplicate = calculateProjectEstimate({
    propertyType: 'apartment',
    areaSqFt: 2000,
    tier: 'turnkey',
    addOns: ['vr_walkthrough', 'brass_lighting', 'vr_walkthrough'],
  });

  assert.equal(single.addOnsTotal, duplicate.addOnsTotal);
  assert.equal(single.estimatedWeeks, duplicate.estimatedWeeks);
  assert.ok(single.addOnsTotal > 0);
});

test('formatInrCompact formats Lakhs and Crores accurately', () => {
  assert.equal(formatInrCompact(12500000), '₹1.25 Cr');
  assert.equal(formatInrCompact(4550000), '₹45.5 L');
  assert.equal(formatInrCompact(85000), '₹85,000');
});

test('validateConsultationForm rejects empty/invalid values and accepts valid inputs', () => {
  const invalid = validateConsultationForm({
    fullName: 'A',
    phone: '123',
    email: 'not-an-email',
    city: '',
    notes: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.city);

  const valid = validateConsultationForm({
    fullName: 'Aarav Mehta',
    phone: '+91 89591 59207',
    email: 'aarav@mehtaestates.in',
    city: 'Indore',
    notes: '4,800 sq.ft villa',
  });
  assert.deepEqual(valid, {});
});
