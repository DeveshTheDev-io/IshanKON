import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMERA_PRESETS,
  LIGHTING_MOODS,
  MATERIAL_FINISHES,
  computeExplodeOffsets,
} from './villaConfig';

test('computeExplodeOffsets clamps and scales architectural assembly layers', () => {
  const closed = computeExplodeOffsets(-0.4);
  assert.equal(closed.roofSlabY, 0);
  assert.equal(closed.upperFloorY, 0);
  assert.equal(closed.louversX, 0);

  const half = computeExplodeOffsets(0.5);
  assert.ok(half.roofSlabY > half.upperFloorY);
  assert.ok(half.louversX > 0);

  const full = computeExplodeOffsets(2.5);
  assert.equal(full.roofSlabY, 3.1);
  assert.equal(full.upperFloorY, 1.45);
});

test('all camera presets, lighting moods, and finishes are defined cleanly', () => {
  assert.equal(Object.keys(CAMERA_PRESETS).length, 4);
  assert.equal(Object.keys(LIGHTING_MOODS).length, 3);
  assert.equal(Object.keys(MATERIAL_FINISHES).length, 3);
});
