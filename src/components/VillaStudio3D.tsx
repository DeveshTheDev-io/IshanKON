import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Layers, RotateCcw, SunMedium } from 'lucide-react';
import {
  ARCHITECTURAL_ELEMENTS,
  ArchitecturalHotspotInfo,
  buildIshanKonVilla,
  VillaSceneHandles,
} from '../three/buildIshanKonVilla';
import { createProceduralTextures } from '../three/proceduralTextures';
import {
  CAMERA_PRESETS,
  CameraPresetId,
  computeExplodeOffsets,
  LIGHTING_MOODS,
  LightingMoodId,
  MATERIAL_FINISHES,
  MaterialFinishId,
} from '../three/villaConfig';

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function VillaStudio3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('exterior');
  const [lightingMood, setLightingMood] = useState<LightingMoodId>('golden_hour');
  const [materialFinish, setMaterialFinish] = useState<MaterialFinishId>('travertine_teak');
  const [explodeValue, setExplodeValue] = useState<number>(0);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [selectedElement, setSelectedElement] = useState<ArchitecturalHotspotInfo>(
    ARCHITECTURAL_ELEMENTS.cantilever_roof
  );
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const stateRef = useRef({
    cameraPreset: 'exterior' as CameraPresetId,
    lightingMood: 'golden_hour' as LightingMoodId,
    materialFinish: 'travertine_teak' as MaterialFinishId,
    explodeTarget: 0,
    cameraAnimating: false,
  });

  const sceneApiRef = useRef<{
    requestRender: () => void;
    applyMood: (moodId: LightingMoodId) => void;
    applyFinish: (finishId: MaterialFinishId) => void;
    triggerCameraPreset: (presetId: CameraPresetId) => void;
    setExplode: (val: number) => void;
  } | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 540;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = LIGHTING_MOODS.golden_hour.exposure;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const initialMood = LIGHTING_MOODS.golden_hour;
    scene.background = new THREE.Color(initialMood.bgColor);
    scene.fog = new THREE.FogExp2(initialMood.fogColor, 0.018);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 120);
    const initialCam = CAMERA_PRESETS.exterior;
    camera.position.set(...initialCam.position);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...initialCam.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 5.5;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minPolarAngle = 0.12;

    // 3-Point Warm/Cool Studio Lighting Rig (<= 1 shadow caster)
    const keyLight = new THREE.DirectionalLight(initialMood.keyColor, initialMood.keyIntensity);
    keyLight.position.set(...initialMood.keyPosition);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -12;
    keyLight.shadow.camera.right = 12;
    keyLight.shadow.camera.top = 12;
    keyLight.shadow.camera.bottom = -12;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 42;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      initialMood.hemiSky,
      initialMood.hemiGround,
      initialMood.hemiIntensity
    );
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight('#D2DFEF', 0.48);
    rimLight.position.set(-11, 7, -12);
    scene.add(rimLight);

    // Interior warm point lights (unshadowed, within budget)
    const salonPoint = new THREE.PointLight(initialMood.interiorGlow, initialMood.interiorIntensity, 13, 1.6);
    salonPoint.position.set(-1.1, 2.75, -1.0);
    scene.add(salonPoint);

    const diningPoint = new THREE.PointLight(initialMood.interiorGlow, initialMood.interiorIntensity * 0.85, 11, 1.6);
    diningPoint.position.set(2.3, 2.7, -1.3);
    scene.add(diningPoint);

    const upperPoint = new THREE.PointLight(initialMood.interiorGlow, initialMood.interiorIntensity * 0.75, 12, 1.6);
    upperPoint.position.set(-0.6, 5.7, -0.8);
    scene.add(upperPoint);

    const lanternPoint = new THREE.PointLight('#FFAA40', 1.6, 9, 1.7);
    lanternPoint.position.set(-3.6, 4.9, 2.5);
    scene.add(lanternPoint);

    const maxAnisotropy = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const textures = createProceduralTextures(maxAnisotropy);
    const villa: VillaSceneHandles = buildIshanKonVilla(
      textures,
      MATERIAL_FINISHES.travertine_teak,
      isSoftwareGl
    );
    scene.add(villa.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let currentExplode = 0;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    const startTimeMs = performance.now();
    let lastTickMs = startTimeMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;

        const nowMs = performance.now();
        const dt = Math.min(0.1, (nowMs - lastTickMs) / 1000);
        const elapsed = (nowMs - startTimeMs) / 1000;
        lastTickMs = nowMs;
        let needsAnotherFrame = false;

        // Smooth explode interpolation
        if (Math.abs(currentExplode - stateRef.current.explodeTarget) > 0.002) {
          currentExplode = THREE.MathUtils.damp(
            currentExplode,
            stateRef.current.explodeTarget,
            7.5,
            dt
          );
          const offsets = computeExplodeOffsets(currentExplode);
          villa.roofGroup.position.y = offsets.roofSlabY;
          villa.upperGroup.position.y = offsets.upperFloorY;
          villa.louversGroup.position.x = offsets.louversX;
          villa.lanternsGroup.position.y = offsets.roofSlabY * 0.65;
          needsAnotherFrame = true;
        } else if (currentExplode !== stateRef.current.explodeTarget) {
          currentExplode = stateRef.current.explodeTarget;
          const offsets = computeExplodeOffsets(currentExplode);
          villa.roofGroup.position.y = offsets.roofSlabY;
          villa.upperGroup.position.y = offsets.upperFloorY;
          villa.louversGroup.position.x = offsets.louversX;
          villa.lanternsGroup.position.y = offsets.roofSlabY * 0.65;
        }

        // Smooth camera preset damping
        if (stateRef.current.cameraAnimating) {
          const preset = CAMERA_PRESETS[stateRef.current.cameraPreset];
          _targetCamPos.set(...preset.position);
          _targetLookAt.set(...preset.target);

          const alpha = 1 - Math.exp(-6.5 * dt);
          camera.position.lerp(_targetCamPos, alpha);
          controls.target.lerp(_targetLookAt, alpha);

          if (
            camera.position.distanceTo(_targetCamPos) < 0.04 &&
            controls.target.distanceTo(_targetLookAt) < 0.04
          ) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetLookAt);
            stateRef.current.cameraAnimating = false;
          } else {
            needsAnotherFrame = true;
          }
        }

        villa.updateAmbient(elapsed);
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsAnotherFrame) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    // Cancel camera glide immediately on manual user drag/zoom
    const onControlStart = () => {
      stateRef.current.cameraAnimating = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // Raycasting on pointer tap (click without drag)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(villa.interactables, true);
      if (hits.length > 0) {
        const key = hits[0].object.userData.elementKey as string | undefined;
        if (key && ARCHITECTURAL_ELEMENTS[key]) {
          setSelectedElement(ARCHITECTURAL_ELEMENTS[key]);
        }
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    sceneApiRef.current = {
      requestRender,
      applyMood: (moodId) => {
        const mood = LIGHTING_MOODS[moodId];
        scene.background = new THREE.Color(mood.bgColor);
        scene.fog = new THREE.FogExp2(mood.fogColor, 0.018);
        keyLight.color.set(mood.keyColor);
        keyLight.intensity = mood.keyIntensity;
        keyLight.position.set(...mood.keyPosition);
        hemiLight.color.set(mood.hemiSky);
        hemiLight.groundColor.set(mood.hemiGround);
        hemiLight.intensity = mood.hemiIntensity;
        salonPoint.color.set(mood.interiorGlow);
        salonPoint.intensity = mood.interiorIntensity;
        diningPoint.color.set(mood.interiorGlow);
        diningPoint.intensity = mood.interiorIntensity * 0.85;
        upperPoint.color.set(mood.interiorGlow);
        upperPoint.intensity = mood.interiorIntensity * 0.75;
        renderer.toneMappingExposure = mood.exposure;
        villa.setInteriorGlow(mood.interiorGlow, mood.interiorIntensity * 0.85);
        requestRender();
      },
      applyFinish: (finishId) => {
        villa.applyFinish(MATERIAL_FINISHES[finishId]);
        requestRender();
      },
      triggerCameraPreset: (presetId) => {
        stateRef.current.cameraPreset = presetId;
        stateRef.current.cameraAnimating = true;
        requestRender();
      },
      setExplode: (val) => {
        stateRef.current.explodeTarget = val;
        requestRender();
      },
    };

    // Immediate initial frame + coalesced render queue
    controls.update();
    renderer.render(scene, camera);
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      villa.dispose();
      textures.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  const handleSelectCamera = (presetId: CameraPresetId) => {
    setCameraPreset(presetId);
    sceneApiRef.current?.triggerCameraPreset(presetId);
  };

  const handleSelectMood = (moodId: LightingMoodId) => {
    setLightingMood(moodId);
    stateRef.current.lightingMood = moodId;
    sceneApiRef.current?.applyMood(moodId);
  };

  const handleSelectFinish = (finishId: MaterialFinishId) => {
    setMaterialFinish(finishId);
    stateRef.current.materialFinish = finishId;
    sceneApiRef.current?.applyFinish(finishId);
  };

  const handleExplodeChange = (val: number) => {
    setExplodeValue(val);
    sceneApiRef.current?.setExplode(val);
  };

  const handleResetView = () => {
    setCameraPreset('exterior');
    setExplodeValue(0);
    sceneApiRef.current?.setExplode(0);
    sceneApiRef.current?.triggerCameraPreset('exterior');
  };

  return (
    <div
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[620px] rounded-2xl overflow-hidden bg-[#18130E] border border-[#2C241B]"
      data-testid="villa-3d-stage"
      data-camera={cameraPreset}
      data-mood={lightingMood}
      data-finish={materialFinish}
    >
      {/* Dedicated isolated WebGL mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D IshanKon Signature Villa Model"
      />

      {webglUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#18130E] text-[#F5EFE6]">
          <p className="font-display text-2xl font-semibold">3D Spatial Preview Ready</p>
          <p className="mt-2 max-w-md text-sm text-[#C7BCAC]">
            Hardware 3D acceleration is unavailable in this browser context. Explore our architectural portfolio and interactive project estimator below.
          </p>
        </div>
      )}

      {/* Top-Left Architectural Inspector Readout (Compact & mobile-safe) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-3">
        <div className="pointer-events-auto max-w-[235px] sm:max-w-sm rounded-xl bg-[#14100C]/90 border border-[#3B3023] px-3.5 py-2.5 text-[#FAF6EE]">
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-wider text-[#D4A148]">
            <span>3D ATELIER</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">DRAG TO ORBIT · CLICK STRUCTURE</span>
          </div>
          <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#FAF6EE] truncate">
            {selectedElement.title}
          </p>
          <p className="hidden sm:block mt-0.5 text-xs text-[#C8BCA9] truncate">
            {selectedElement.spec}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D camera view"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-[#14100C]/90 border border-[#3B3023] px-3 py-2 text-xs font-medium text-[#EFE6D8] hover:border-[#C8923A] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#D4A148]" />
          <span>Reset View</span>
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Mid-Screen Occlusion) */}
      <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          aria-expanded={!dockCollapsed}
          aria-label={dockCollapsed ? 'Show 3D Studio Controls' : 'Hide 3D Studio Controls'}
          className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 rounded-lg bg-[#14100C]/95 border border-[#3B3023] px-3 py-1.5 text-xs font-medium text-[#E9DFCF] hover:border-[#C8923A] transition-colors whitespace-nowrap cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#D4A148]" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#D4A148]" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto w-full max-w-[900px] rounded-xl bg-[#14100C]/95 border border-[#3B3023] p-2.5 sm:p-3 text-[#FAF6EE]">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
              {/* Camera Views */}
              <div className="flex items-center gap-1 shrink-0">
                {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectCamera(id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      cameraPreset === id
                        ? 'bg-[#C8923A] text-[#14100C]'
                        : 'bg-[#221B14] text-[#D8CEBE] hover:text-white hover:bg-[#2C231A]'
                    }`}
                  >
                    {CAMERA_PRESETS[id].label}
                  </button>
                ))}
              </div>

              {/* Lighting Moods */}
              <div className="flex items-center gap-1 shrink-0">
                <SunMedium className="w-3.5 h-3.5 text-[#D4A148] shrink-0 mr-0.5" aria-hidden="true" />
                {(Object.keys(LIGHTING_MOODS) as LightingMoodId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectMood(id)}
                    className={`px-2 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lightingMood === id
                        ? 'bg-[#FAF6EE] text-[#14100C]'
                        : 'bg-[#221B14] text-[#D8CEBE] hover:text-white'
                    }`}
                  >
                    {LIGHTING_MOODS[id].label.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Exploded Assembly Slider */}
              <div className="flex items-center gap-2 min-w-[140px] flex-1 lg:max-w-[180px]">
                <Layers className="w-3.5 h-3.5 text-[#D4A148] shrink-0" aria-hidden="true" />
                <label htmlFor="villa-explode-slider" className="text-xs text-[#D8CEBE] whitespace-nowrap">
                  Explode
                </label>
                <input
                  id="villa-explode-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={explodeValue}
                  onChange={(e) => handleExplodeChange(parseFloat(e.target.value))}
                  className="w-full accent-[#C8923A] cursor-pointer"
                />
              </div>
            </div>

            {/* Material Finish Selector Row */}
            <div className="mt-2 pt-2 border-t border-[#2A2118] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs text-[#B3A693]">Finish Palette</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(MATERIAL_FINISHES) as MaterialFinishId[]).map((id) => {
                  const finish = MATERIAL_FINISHES[id];
                  const active = materialFinish === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectFinish(id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#2B2219] text-white border border-[#C8923A]'
                          : 'bg-[#1B1611] text-[#C8BCA9] border border-transparent hover:border-[#3B3023]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-sm border border-white/20 shrink-0"
                        style={{ backgroundColor: finish.stoneColor }}
                      />
                      <span>{finish.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
