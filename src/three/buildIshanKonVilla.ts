import * as THREE from 'three';
import { ProceduralTextureSet } from './proceduralTextures';
import { MaterialFinish } from './villaConfig';

export interface VillaSceneHandles {
  root: THREE.Group;
  roofGroup: THREE.Group;
  upperGroup: THREE.Group;
  louversGroup: THREE.Group;
  lanternsGroup: THREE.Group;
  interactables: THREE.Object3D[];
  applyFinish: (finish: MaterialFinish) => void;
  setInteriorGlow: (colorHex: string, intensity: number) => void;
  updateAmbient: (elapsed: number) => void;
  dispose: () => void;
}

export interface ArchitecturalHotspotInfo {
  id: string;
  title: string;
  spec: string;
  detail: string;
}

export const ARCHITECTURAL_ELEMENTS: Record<string, ArchitecturalHotspotInfo> = {
  cantilever_roof: {
    id: 'cantilever_roof',
    title: 'Cantilevered Roof & Timber Soffit',
    spec: '3.2m Overhang · 2700K Linear Recessed Wash',
    detail: 'Engineered overhang shields west-facing curtain glass while framing the upper terrace.',
  },
  timber_louvers: {
    id: 'timber_louvers',
    title: 'Vertical Burma Teak Louver Screen',
    spec: '14 Quarter-Sawn Fins · Hand-Rubbed Oil',
    detail: 'Rhythmic vertical timber blades modulate afternoon sunlight and add warm sculptural depth.',
  },
  living_salon: {
    id: 'living_salon',
    title: 'Double-Glazed Living Salon',
    spec: 'Low-Iron Acoustic Glass · Honed Plinth',
    detail: 'Seamless indoor-outdoor pavilion furnished with custom bouclé seating and monolithic stone.',
  },
  brass_lanterns: {
    id: 'brass_lanterns',
    title: 'Heritage Brushed Brass Lanterns',
    spec: 'Hand-Turned Brass · 2400K Warm Filament',
    detail: 'Suspended architectural lanterns nodding to IshanKon’s signature warmth and heritage poise.',
  },
  water_court: {
    id: 'water_court',
    title: 'Reflecting Terrace & Travertine Plinth',
    spec: 'Vein-Cut Roman Travertine · Passive Cooling',
    detail: 'Mirror-still courtyard water basin cools prevailing breezes before entering the main salon.',
  },
};

function tagInteractable(obj: THREE.Object3D, elementKey: string, list: THREE.Object3D[]) {
  obj.userData.elementKey = elementKey;
  obj.traverse((child) => {
    child.userData.elementKey = elementKey;
  });
  list.push(obj);
}

function buildBrassLantern(
  brassMat: THREE.Material,
  glowMat: THREE.Material,
  scale: number,
  dropLength: number
): THREE.Group {
  const lantern = new THREE.Group();

  // Suspension rod
  const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, dropLength, 8);
  const rod = new THREE.Mesh(rodGeo, brassMat);
  rod.position.y = -dropLength / 2;
  lantern.add(rod);

  const bodyY = -dropLength;

  // Lathe silhouette dome + flared filigree waist + base finial
  const pts = [
    new THREE.Vector2(0.0, 0.28 * scale),
    new THREE.Vector2(0.11 * scale, 0.21 * scale),
    new THREE.Vector2(0.16 * scale, 0.09 * scale),
    new THREE.Vector2(0.14 * scale, -0.08 * scale),
    new THREE.Vector2(0.08 * scale, -0.2 * scale),
    new THREE.Vector2(0.0, -0.27 * scale),
  ];
  const crownGeo = new THREE.LatheGeometry(pts.slice(0, 3), 12);
  const crown = new THREE.Mesh(crownGeo, brassMat);
  crown.position.y = bodyY;
  lantern.add(crown);

  const baseCupGeo = new THREE.LatheGeometry(pts.slice(3), 12);
  const baseCup = new THREE.Mesh(baseCupGeo, brassMat);
  baseCup.position.y = bodyY;
  lantern.add(baseCup);

  // Warm illuminated inner core
  const coreGeo = new THREE.SphereGeometry(0.11 * scale, 12, 10);
  const core = new THREE.Mesh(coreGeo, glowMat);
  core.position.y = bodyY + 0.01 * scale;
  lantern.add(core);

  // Brass vertical ribs (4 ribs)
  const ribGeo = new THREE.CylinderGeometry(0.008 * scale, 0.008 * scale, 0.28 * scale, 6);
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const rib = new THREE.Mesh(ribGeo, brassMat);
    rib.position.set(Math.cos(angle) * 0.145 * scale, bodyY, Math.sin(angle) * 0.145 * scale);
    lantern.add(rib);
  }

  return lantern;
}

function buildTree(
  trunkMat: THREE.Material,
  canopyMat: THREE.Material,
  shadowMat: THREE.Material,
  heightScale: number
): THREE.Group {
  const tree = new THREE.Group();

  // Contact shadow disc
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(1.15 * heightScale, 16), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.015;
  tree.add(shadowDisc);

  // Main trunk + secondary fork
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * heightScale, 0.16 * heightScale, 1.9 * heightScale, 8),
    trunkMat
  );
  trunk.position.y = 0.95 * heightScale;
  trunk.castShadow = true;
  tree.add(trunk);

  const branch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04 * heightScale, 0.07 * heightScale, 1.0 * heightScale, 6),
    trunkMat
  );
  branch.position.set(0.24 * heightScale, 1.45 * heightScale, 0.12 * heightScale);
  branch.rotation.z = -0.45;
  branch.castShadow = true;
  tree.add(branch);

  // Multi-tiered organic canopy clusters
  const clusters: Array<[number, number, number, number]> = [
    [0, 2.25, 0, 0.85],
    [-0.55, 1.95, 0.35, 0.62],
    [0.58, 2.05, -0.25, 0.66],
    [0.18, 2.68, 0.22, 0.56],
  ];
  for (const [x, y, z, r] of clusters) {
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r * heightScale, 1), canopyMat);
    puff.position.set(x * heightScale, y * heightScale, z * heightScale);
    puff.scale.set(1.05, 0.82, 1.05);
    puff.castShadow = true;
    puff.receiveShadow = true;
    tree.add(puff);
  }

  return tree;
}

export function buildIshanKonVilla(
  textures: ProceduralTextureSet,
  initialFinish: MaterialFinish,
  isSoftwareGl: boolean
): VillaSceneHandles {
  const root = new THREE.Group();
  const roofGroup = new THREE.Group();
  const upperGroup = new THREE.Group();
  const louversGroup = new THREE.Group();
  const lanternsGroup = new THREE.Group();
  const interactables: THREE.Object3D[] = [];

  // Shared materials for runtime finish swapping
  const stonePrimaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialFinish.stoneColor),
    map: textures.travertineMap,
    bumpMap: textures.travertineBump,
    bumpScale: 0.025,
    roughness: initialFinish.stoneRoughness,
    metalness: 0.05,
  });

  const stoneSecondaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialFinish.stoneSecondary),
    bumpMap: textures.travertineBump,
    bumpScale: 0.015,
    roughness: Math.min(0.92, initialFinish.stoneRoughness + 0.12),
    metalness: 0.05,
  });

  const timberMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialFinish.timberColor),
    map: textures.woodMap,
    bumpMap: textures.woodBump,
    bumpScale: 0.02,
    roughness: initialFinish.timberRoughness,
    metalness: 0.04,
  });

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialFinish.metalColor),
    metalness: 0.9,
    roughness: initialFinish.metalRoughness,
    clearcoat: 0.35,
  });

  const mullionMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#191715'),
    metalness: 0.72,
    roughness: 0.32,
  });

  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#F3EFE7'),
    roughness: 0.78,
    metalness: 0.02,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#E8F1F2'),
    metalness: 0.05,
    roughness: 0.06,
    transparent: true,
    opacity: isSoftwareGl ? 0.32 : 0.28,
    depthWrite: false,
    ior: 1.5,
  });

  const sofaMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialFinish.fabricColor),
    roughness: 0.9,
    metalness: 0.0,
  });

  const rugMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialFinish.rugColor),
    bumpMap: textures.rugBump,
    bumpScale: 0.03,
    roughness: 0.95,
    metalness: 0.0,
  });

  const warmGlowMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFE0AA'),
    emissive: new THREE.Color('#FFAD42'),
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1F363B'),
    metalness: 0.15,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  const lawnMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2B3626'),
    roughness: 0.94,
    metalness: 0.0,
  });

  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadowMap,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
  });

  const treeTrunkMat = new THREE.MeshStandardMaterial({ color: '#4B3A2C', roughness: 0.88 });
  const treeCanopyMat = new THREE.MeshStandardMaterial({ color: '#394D32', roughness: 0.84 });

  // 1. Ground Terrain & Architectural Plinth
  const groundLawn = new THREE.Mesh(new THREE.BoxGeometry(28, 0.3, 24), lawnMat);
  groundLawn.position.set(0, -0.17, 0);
  groundLawn.receiveShadow = true;
  root.add(groundLawn);

  // Main Villa Plinth (y = 0.0 to 0.24)
  const mainPlinth = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.24, 9.2), stonePrimaryMat);
  mainPlinth.position.set(-0.4, 0.12, -0.4);
  mainPlinth.receiveShadow = true;
  mainPlinth.castShadow = true;
  root.add(mainPlinth);

  // Front walkway stepping slabs
  for (let i = 0; i < 4; i++) {
    const stepSlab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.85), stoneSecondaryMat);
    stepSlab.position.set(-2.1, 0.06, 4.9 + i * 1.15);
    stepSlab.receiveShadow = true;
    root.add(stepSlab);
  }

  // Reflecting Water Court (right foreground, cleanly offset above plinth base)
  const waterCourtGroup = new THREE.Group();
  const poolBasin = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.18, 3.8), stoneSecondaryMat);
  poolBasin.position.set(3.1, 0.09, 3.6);
  poolBasin.receiveShadow = true;
  waterCourtGroup.add(poolBasin);

  const waterSurface = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.04, 3.4), waterMat);
  waterSurface.position.set(3.1, 0.19, 3.6);
  waterCourtGroup.add(waterSurface);

  // Low brass planter accent beside water court
  const planterBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.36, 1.1), stonePrimaryMat);
  planterBox.position.set(5.4, 0.3, 1.5);
  planterBox.castShadow = true;
  waterCourtGroup.add(planterBox);

  const planterRim = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.06, 1.16), brassMat);
  planterRim.position.set(5.4, 0.49, 1.5);
  waterCourtGroup.add(planterRim);

  tagInteractable(waterCourtGroup, 'water_court', interactables);
  root.add(waterCourtGroup);

  // 2. Ground Floor Structure & Interior Living Salon
  const groundFloorGroup = new THREE.Group();

  // Rear travertine feature wall & left stone pier
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 3.1, 0.35), stonePrimaryMat);
  rearWall.position.set(-1.1, 1.79, -3.7);
  rearWall.castShadow = true;
  rearWall.receiveShadow = true;
  groundFloorGroup.add(rearWall);

  const leftStonePier = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.1, 5.4), stonePrimaryMat);
  leftStonePier.position.set(-5.0, 1.79, -1.1);
  leftStonePier.castShadow = true;
  leftStonePier.receiveShadow = true;
  groundFloorGroup.add(leftStonePier);

  // Timber interior feature panel inside living salon
  const timberBackdrop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.75, 0.14), timberMat);
  timberBackdrop.position.set(-1.4, 1.7, -3.45);
  groundFloorGroup.add(timberBackdrop);

  // Brass geometric IK wall inlay
  const brassInlayRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.025, 8, 28), brassMat);
  brassInlayRing.position.set(-1.4, 2.05, -3.35);
  groundFloorGroup.add(brassInlayRing);

  // Living Salon Furniture (Composite multi-part objects)
  const salonFurniture = new THREE.Group();

  // Woven area rug (offset y >= 0.02 above plinth top 0.24 -> 0.265)
  const rug = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.03, 3.2), rugMat);
  rug.position.set(-1.1, 0.265, -0.9);
  rug.receiveShadow = true;
  salonFurniture.add(rug);

  // L-shaped Sofa (plinth + base + 4 cushions + backrest)
  const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.22, 0.98), timberMat);
  sofaBase.position.set(-1.3, 0.39, -2.0);
  sofaBase.castShadow = true;
  salonFurniture.add(sofaBase);

  const sofaChaise = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.22, 1.65), timberMat);
  sofaChaise.position.set(-2.32, 0.39, -1.35);
  sofaChaise.castShadow = true;
  salonFurniture.add(sofaChaise);

  const sofaSeat = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.24, 0.88), sofaMat);
  sofaSeat.position.set(-1.3, 0.61, -1.96);
  sofaSeat.castShadow = true;
  salonFurniture.add(sofaSeat);

  const sofaChaiseSeat = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 1.55), sofaMat);
  sofaChaiseSeat.position.set(-2.32, 0.61, -1.35);
  sofaChaiseSeat.castShadow = true;
  salonFurniture.add(sofaChaiseSeat);

  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.48, 0.24), sofaMat);
  sofaBack.position.set(-1.3, 0.85, -2.35);
  sofaBack.castShadow = true;
  salonFurniture.add(sofaBack);

  // Monolithic Travertine Coffee Table + Brass Base + Vessel
  const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.28, 16), brassMat);
  tableBase.position.set(-0.9, 0.42, -0.8);
  salonFurniture.add(tableBase);

  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.08, 24), stonePrimaryMat);
  tableTop.position.set(-0.9, 0.59, -0.8);
  tableTop.castShadow = true;
  salonFurniture.add(tableTop);

  const tableVessel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.26, 12), brassMat);
  tableVessel.position.set(-0.85, 0.76, -0.82);
  salonFurniture.add(tableVessel);

  // Right-wing Dining Table & Chairs
  const diningTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.09, 1.05), stoneSecondaryMat);
  diningTop.position.set(2.3, 0.98, -1.5);
  diningTop.castShadow = true;
  salonFurniture.add(diningTop);

  const diningPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.45), timberMat);
  diningPedestal.position.set(2.3, 0.59, -1.5);
  salonFurniture.add(diningPedestal);

  for (let c = 0; c < 4; c++) {
    const chairX = 1.85 + (c % 2) * 0.9;
    const chairZ = c < 2 ? -2.22 : -0.78;
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.42), sofaMat);
    chairSeat.position.set(chairX, 0.46, chairZ);
    salonFurniture.add(chairSeat);
  }

  tagInteractable(salonFurniture, 'living_salon', interactables);
  groundFloorGroup.add(salonFurniture);

  // Ground Floor Curtain Wall Mullions & Glass
  const gfMullionPositions = [-4.0, -2.0, 0.0, 2.0, 3.8];
  for (const mx of gfMullionPositions) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 3.05, 0.09), mullionMat);
    post.position.set(mx, 1.76, 1.58);
    groundFloorGroup.add(post);
  }
  const gfTopRail = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.09, 0.1), mullionMat);
  gfTopRail.position.set(-0.1, 3.24, 1.58);
  groundFloorGroup.add(gfTopRail);

  const gfFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(7.8, 2.98, 0.03), glassMat);
  gfFrontGlass.position.set(-0.1, 1.75, 1.58);
  gfFrontGlass.renderOrder = 2;
  groundFloorGroup.add(gfFrontGlass);

  const gfSideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.98, 5.1), glassMat);
  gfSideGlass.position.set(3.8, 1.75, -1.0);
  gfSideGlass.renderOrder = 2;
  groundFloorGroup.add(gfSideGlass);

  // Ground floor recessed warm soffit light bar
  const gfCoveLight = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.04, 0.16), warmGlowMat);
  gfCoveLight.position.set(-0.2, 3.2, -1.2);
  groundFloorGroup.add(gfCoveLight);

  root.add(groundFloorGroup);

  // 3. Upper Cantilevered Floor & Master Suite Terrace (lifts on explode)
  const upperSlab = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.34, 7.6), whitePlasterMat);
  upperSlab.position.set(0.2, 3.45, -0.1);
  upperSlab.castShadow = true;
  upperSlab.receiveShadow = true;
  upperGroup.add(upperSlab);

  // Timber soffit underside beneath the cantilevered overhang
  const upperSoffit = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.06, 7.2), timberMat);
  upperSoffit.position.set(0.2, 3.26, -0.1);
  upperGroup.add(upperSoffit);

  // Upper floor travertine core & rear walls
  const upperRearWall = new THREE.Mesh(new THREE.BoxGeometry(8.6, 2.75, 0.32), stonePrimaryMat);
  upperRearWall.position.set(-0.6, 4.98, -3.55);
  upperRearWall.castShadow = true;
  upperGroup.add(upperRearWall);

  const upperLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.75, 4.9), stoneSecondaryMat);
  upperLeftWall.position.set(-4.75, 4.98, -1.1);
  upperLeftWall.castShadow = true;
  upperGroup.add(upperLeftWall);

  // Upper lounge daybed
  const upperDaybed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 1.35), sofaMat);
  upperDaybed.position.set(-1.6, 3.84, -1.6);
  upperDaybed.castShadow = true;
  upperGroup.add(upperDaybed);

  // Upper suite curtain glazing
  const ufMullions = [-4.2, -2.1, 0.0, 2.1, 3.7];
  for (const ux of ufMullions) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.72, 0.08), mullionMat);
    post.position.set(ux, 4.96, 1.32);
    upperGroup.add(post);
  }
  const ufGlass = new THREE.Mesh(new THREE.BoxGeometry(7.9, 2.68, 0.03), glassMat);
  ufGlass.position.set(-0.25, 4.96, 1.32);
  ufGlass.renderOrder = 3;
  upperGroup.add(ufGlass);

  // Cantilevered Balcony Frameless Glass Balustrade
  const balconyGlass = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.96, 0.03), glassMat);
  balconyGlass.position.set(0.2, 4.1, 3.6);
  balconyGlass.renderOrder = 4;
  upperGroup.add(balconyGlass);

  const balconyHandrail = new THREE.Mesh(new THREE.BoxGeometry(10.26, 0.04, 0.07), brassMat);
  balconyHandrail.position.set(0.2, 4.58, 3.6);
  upperGroup.add(balconyHandrail);

  const balconySideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.96, 2.3), glassMat);
  balconySideGlass.position.set(-4.9, 4.1, 2.45);
  balconySideGlass.renderOrder = 4;
  upperGroup.add(balconySideGlass);

  const ufCoveLight = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.04, 0.16), warmGlowMat);
  ufCoveLight.position.set(-0.4, 6.24, -1.0);
  upperGroup.add(ufCoveLight);

  root.add(upperGroup);

  // 4. Cantilevered Roof Slab (lifts higher on explode)
  const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.36, 8.2), whitePlasterMat);
  roofSlab.position.set(0.3, 6.52, -0.15);
  roofSlab.castShadow = true;
  roofSlab.receiveShadow = true;
  roofGroup.add(roofSlab);

  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(11.48, 0.08, 8.28), mullionMat);
  roofTrim.position.set(0.3, 6.72, -0.15);
  roofGroup.add(roofTrim);

  const roofSoffit = new THREE.Mesh(new THREE.BoxGeometry(10.9, 0.06, 7.7), timberMat);
  roofSoffit.position.set(0.3, 6.32, -0.15);
  roofGroup.add(roofSoffit);

  tagInteractable(roofGroup, 'cantilever_roof', interactables);
  root.add(roofGroup);

  // 5. Right-Wing Vertical Burma Teak Louver Screen (14 fins, slides outward on explode)
  const louverGeo = new THREE.BoxGeometry(0.09, 6.08, 0.34);
  for (let i = 0; i < 14; i++) {
    const fin = new THREE.Mesh(louverGeo, timberMat);
    fin.position.set(4.55, 3.28, -3.1 + i * 0.45);
    fin.rotation.y = 0.22;
    fin.castShadow = true;
    fin.receiveShadow = true;
    louversGroup.add(fin);
  }
  // Top & bottom anodized louver header rails
  const louverHeader = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 6.4), mullionMat);
  louverHeader.position.set(4.55, 6.3, -0.2);
  louversGroup.add(louverHeader);

  tagInteractable(louversGroup, 'timber_louvers', interactables);
  root.add(louversGroup);

  // 6. Heritage Hanging Brass Lanterns (3-cluster inspired by reference image)
  const lanternSpecs: Array<{ x: number; y: number; z: number; scale: number; drop: number }> = [
    { x: -3.7, y: 6.3, z: 2.6, scale: 1.05, drop: 1.25 },
    { x: -3.1, y: 6.3, z: 2.85, scale: 0.82, drop: 0.85 },
    { x: -4.2, y: 6.3, z: 2.35, scale: 0.72, drop: 1.6 },
  ];
  for (const spec of lanternSpecs) {
    const lantern = buildBrassLantern(brassMat, warmGlowMat, spec.scale, spec.drop);
    lantern.position.set(spec.x, spec.y, spec.z);
    lanternsGroup.add(lantern);
  }
  tagInteractable(lanternsGroup, 'brass_lanterns', interactables);
  root.add(lanternsGroup);

  // 7. Architectural Trees & Garden Framing
  const treePositions: Array<[number, number, number]> = [
    [-7.6, -2.5, 1.25],
    [-8.2, 2.8, 0.92],
    [7.4, -3.2, 1.35],
    [7.8, 1.6, 0.85],
  ];
  for (const [tx, tz, sc] of treePositions) {
    const tree = buildTree(treeTrunkMat, treeCanopyMat, contactShadowMat, sc);
    tree.position.set(tx, -0.02, tz);
    root.add(tree);
  }

  // Warm garden bollard path lights
  for (let b = 0; b < 3; b++) {
    const bollardPost = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.52, 0.09), mullionMat);
    bollardPost.position.set(-3.45, 0.24, 4.9 + b * 1.45);
    root.add(bollardPost);

    const bollardHead = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.09), warmGlowMat);
    bollardHead.position.set(-3.45, 0.52, 4.9 + b * 1.45);
    root.add(bollardHead);
  }

  // Soft radial contact shadow under main villa plinth
  const villaShadow = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), contactShadowMat);
  villaShadow.rotation.x = -Math.PI / 2;
  villaShadow.position.set(-0.2, -0.01, -0.2);
  root.add(villaShadow);

  return {
    root,
    roofGroup,
    upperGroup,
    louversGroup,
    lanternsGroup,
    interactables,
    applyFinish: (finish: MaterialFinish) => {
      stonePrimaryMat.color.set(finish.stoneColor);
      stonePrimaryMat.roughness = finish.stoneRoughness;
      stoneSecondaryMat.color.set(finish.stoneSecondary);
      timberMat.color.set(finish.timberColor);
      timberMat.roughness = finish.timberRoughness;
      brassMat.color.set(finish.metalColor);
      brassMat.roughness = finish.metalRoughness;
      sofaMat.color.set(finish.fabricColor);
      rugMat.color.set(finish.rugColor);
    },
    setInteriorGlow: (colorHex: string, intensity: number) => {
      warmGlowMat.emissive.set(colorHex);
      warmGlowMat.emissiveIntensity = intensity;
    },
    updateAmbient: (elapsed: number) => {
      lanternsGroup.children.forEach((lantern, idx) => {
        lantern.rotation.z = Math.sin(elapsed * 1.2 + idx * 1.4) * 0.025;
      });
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });
      stonePrimaryMat.dispose();
      stoneSecondaryMat.dispose();
      timberMat.dispose();
      brassMat.dispose();
      mullionMat.dispose();
      whitePlasterMat.dispose();
      glassMat.dispose();
      sofaMat.dispose();
      rugMat.dispose();
      warmGlowMat.dispose();
      waterMat.dispose();
      lawnMat.dispose();
      contactShadowMat.dispose();
      treeTrunkMat.dispose();
      treeCanopyMat.dispose();
    },
  };
}
