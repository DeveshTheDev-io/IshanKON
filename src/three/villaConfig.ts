export type CameraPresetId = 'exterior' | 'lounge' | 'terrace' | 'plan';
export type LightingMoodId = 'golden_hour' | 'evening_lanterns' | 'daylight_studio';
export type MaterialFinishId = 'travertine_teak' | 'nero_walnut' | 'alabaster_brass';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  description: string;
}

export interface LightingMood {
  id: LightingMoodId;
  label: string;
  bgColor: string;
  fogColor: string;
  keyColor: string;
  keyIntensity: number;
  keyPosition: [number, number, number];
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  interiorGlow: string;
  interiorIntensity: number;
  exposure: number;
}

export interface MaterialFinish {
  id: MaterialFinishId;
  label: string;
  stoneColor: string;
  stoneSecondary: string;
  stoneRoughness: number;
  timberColor: string;
  timberRoughness: number;
  metalColor: string;
  metalRoughness: number;
  fabricColor: string;
  rugColor: string;
}

export const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  exterior: {
    id: 'exterior',
    label: 'Exterior',
    position: [15.4, 6.2, 16.6],
    target: [0, 1.4, 0],
    description: 'Signature cantilevered two-story glass pavilion with timber louver bay',
  },
  lounge: {
    id: 'lounge',
    label: 'Salon',
    position: [5.4, 2.3, 6.2],
    target: [-0.8, 1.4, -0.5],
    description: 'Ground floor double-glazed living room, travertine plinth, and brass lanterns',
  },
  terrace: {
    id: 'terrace',
    label: 'Terrace',
    position: [-8.2, 6.4, 9.6],
    target: [0.6, 3.7, -0.3],
    description: 'Cantilevered upper master suite balcony & frameless glass balustrade',
  },
  plan: {
    id: 'plan',
    label: 'Plan',
    position: [12.5, 14.8, 12.5],
    target: [0, 1.4, 0],
    description: 'Architectural massing, courtyard reflection pool, and spatial zoning',
  },
};

export const LIGHTING_MOODS: Record<LightingMoodId, LightingMood> = {
  golden_hour: {
    id: 'golden_hour',
    label: 'Golden Hour',
    bgColor: '#1E1610',
    fogColor: '#1E1610',
    keyColor: '#FFC97D',
    keyIntensity: 2.35,
    keyPosition: [14, 9, 10],
    hemiSky: '#F5D3A1',
    hemiGround: '#3E2D20',
    hemiIntensity: 0.78,
    interiorGlow: '#FFBA5A',
    interiorIntensity: 2.5,
    exposure: 1.08,
  },
  evening_lanterns: {
    id: 'evening_lanterns',
    label: 'Evening Lanterns',
    bgColor: '#0E0D0C',
    fogColor: '#0E0D0C',
    keyColor: '#98B4D4',
    keyIntensity: 0.72,
    keyPosition: [-10, 12, -8],
    hemiSky: '#2E3B4E',
    hemiGround: '#1D1610',
    hemiIntensity: 0.45,
    interiorGlow: '#FFAC47',
    interiorIntensity: 3.4,
    exposure: 1.15,
  },
  daylight_studio: {
    id: 'daylight_studio',
    label: 'Daylight Studio',
    bgColor: '#2B2825',
    fogColor: '#2B2825',
    keyColor: '#FFF8EE',
    keyIntensity: 2.2,
    keyPosition: [10, 16, 12],
    hemiSky: '#DCE6F2',
    hemiGround: '#7C7062',
    hemiIntensity: 0.92,
    interiorGlow: '#FFE2B3',
    interiorIntensity: 1.2,
    exposure: 1.04,
  },
};

export const MATERIAL_FINISHES: Record<MaterialFinishId, MaterialFinish> = {
  travertine_teak: {
    id: 'travertine_teak',
    label: 'Travertine & Teak',
    stoneColor: '#E5DCCB',
    stoneSecondary: '#C8B9A2',
    stoneRoughness: 0.68,
    timberColor: '#8B5630',
    timberRoughness: 0.58,
    metalColor: '#C8923A',
    metalRoughness: 0.24,
    fabricColor: '#EFE9DD',
    rugColor: '#C9B99F',
  },
  nero_walnut: {
    id: 'nero_walnut',
    label: 'Nero & Smoked Walnut',
    stoneColor: '#2C2927',
    stoneSecondary: '#47413D',
    stoneRoughness: 0.38,
    timberColor: '#563724',
    timberRoughness: 0.54,
    metalColor: '#D6A654',
    metalRoughness: 0.2,
    fabricColor: '#D4CCC0',
    rugColor: '#4E4741',
  },
  alabaster_brass: {
    id: 'alabaster_brass',
    label: 'Alabaster & Brass',
    stoneColor: '#F3EFE6',
    stoneSecondary: '#D8CFC0',
    stoneRoughness: 0.55,
    timberColor: '#A9845C',
    timberRoughness: 0.52,
    metalColor: '#D4A148',
    metalRoughness: 0.18,
    fabricColor: '#EAE4D8',
    rugColor: '#B5A690',
  },
};

export interface ExplodeOffsets {
  roofSlabY: number;
  upperFloorY: number;
  louversX: number;
  pergolaY: number;
}

export function computeExplodeOffsets(explodeFactor: number): ExplodeOffsets {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(explodeFactor) ? explodeFactor : 0));
  return {
    roofSlabY: clamped * 3.1,
    upperFloorY: clamped * 1.45,
    louversX: clamped * 2.2,
    pergolaY: clamped * 2.4,
  };
}
