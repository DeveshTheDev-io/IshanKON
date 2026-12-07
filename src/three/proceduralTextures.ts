import * as THREE from 'three';

export interface ProceduralTextureSet {
  travertineMap: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  woodMap: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  rugBump: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable for procedural textures');
  }
  return [canvas, ctx];
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Travertine stone tile & subtle veining
  const [travCanvas, tCtx] = createCanvas(512);
  tCtx.fillStyle = '#EAE2D4';
  tCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 65; i++) {
    const y = (i / 65) * 512;
    const alpha = 0.04 + (i % 5) * 0.015;
    tCtx.fillStyle = i % 2 === 0 ? `rgba(176, 155, 126, ${alpha})` : `rgba(255, 250, 242, ${alpha})`;
    tCtx.fillRect(0, y, 512, 3 + (i % 4));
  }
  // Subtle ashlar stone seams
  tCtx.strokeStyle = 'rgba(120, 104, 82, 0.22)';
  tCtx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = row * 128;
    tCtx.beginPath();
    tCtx.moveTo(0, y);
    tCtx.lineTo(512, y);
    tCtx.stroke();
    const offset = row % 2 === 0 ? 0 : 128;
    for (let col = 0; col < 2; col++) {
      const x = (col * 256 + offset) % 512;
      tCtx.beginPath();
      tCtx.moveTo(x, y);
      tCtx.lineTo(x, y + 128);
      tCtx.stroke();
    }
  }

  const travertineMap = new THREE.CanvasTexture(travCanvas);
  travertineMap.colorSpace = THREE.SRGBColorSpace;
  travertineMap.wrapS = THREE.RepeatWrapping;
  travertineMap.wrapT = THREE.RepeatWrapping;
  travertineMap.repeat.set(2, 2);
  travertineMap.anisotropy = maxAnisotropy;

  // Travertine bump map (linear)
  const [travBumpCanvas, tbCtx] = createCanvas(256);
  tbCtx.fillStyle = '#888888';
  tbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    const x = (i * 73) % 256;
    const y = (i * 41) % 256;
    tbCtx.fillStyle = i % 3 === 0 ? '#686868' : '#9E9E9E';
    tbCtx.fillRect(x, y, 12 + (i % 18), 2);
  }
  const travertineBump = new THREE.CanvasTexture(travBumpCanvas);
  travertineBump.wrapS = THREE.RepeatWrapping;
  travertineBump.wrapT = THREE.RepeatWrapping;
  travertineBump.repeat.set(2, 2);

  // 2. Burma Teak / Architectural Timber grain
  const [woodCanvas, wCtx] = createCanvas(512);
  wCtx.fillStyle = '#A67249';
  wCtx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 4) {
    const shade = Math.sin(x * 0.14) * 14 + Math.cos(x * 0.43) * 8;
    const r = Math.min(255, Math.max(0, 166 + shade));
    const g = Math.min(255, Math.max(0, 114 + shade * 0.7));
    const b = Math.min(255, Math.max(0, 73 + shade * 0.5));
    wCtx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    wCtx.fillRect(x, 0, 4, 512);
  }
  const woodMap = new THREE.CanvasTexture(woodCanvas);
  woodMap.colorSpace = THREE.SRGBColorSpace;
  woodMap.wrapS = THREE.RepeatWrapping;
  woodMap.wrapT = THREE.RepeatWrapping;
  woodMap.anisotropy = maxAnisotropy;

  const [woodBumpCanvas, wbCtx] = createCanvas(256);
  wbCtx.fillStyle = '#808080';
  wbCtx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 2) {
    const val = 128 + Math.round(Math.sin(x * 0.25) * 28);
    wbCtx.fillStyle = `rgb(${val},${val},${val})`;
    wbCtx.fillRect(x, 0, 2, 256);
  }
  const woodBump = new THREE.CanvasTexture(woodBumpCanvas);
  woodBump.wrapS = THREE.RepeatWrapping;
  woodBump.wrapT = THREE.RepeatWrapping;

  // 3. Woven wool rug texture
  const [rugCanvas, rCtx] = createCanvas(256);
  rCtx.fillStyle = '#808080';
  rCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 256; x += 4) {
      const v = (x + y) % 8 === 0 ? 158 : 104;
      rCtx.fillStyle = `rgb(${v},${v},${v})`;
      rCtx.fillRect(x, y, 3, 3);
    }
  }
  const rugBump = new THREE.CanvasTexture(rugCanvas);
  rugBump.wrapS = THREE.RepeatWrapping;
  rugBump.wrapT = THREE.RepeatWrapping;
  rugBump.repeat.set(6, 6);

  // 4. Radial contact shadow disc
  const [shadowCanvas, sCtx] = createCanvas(256);
  const grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 256, 256);
  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);

  return {
    travertineMap,
    travertineBump,
    woodMap,
    woodBump,
    rugBump,
    contactShadowMap,
    dispose: () => {
      travertineMap.dispose();
      travertineBump.dispose();
      woodMap.dispose();
      woodBump.dispose();
      rugBump.dispose();
      contactShadowMap.dispose();
    },
  };
}
