import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SunStudyCanvasProps {
  progress: number;
  isVisible: boolean;
  onWebGLError: () => void;
}

/** Creates a rounded-rectangle hollow frame (thick architectural shell) */
function createRoundedShellGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  outer.moveTo(-hw + r, -hh);
  outer.lineTo(hw - r, -hh);
  outer.quadraticCurveTo(hw, -hh, hw, -hh + r);
  outer.lineTo(hw, hh - r);
  outer.quadraticCurveTo(hw, hh, hw - r, hh);
  outer.lineTo(-hw + r, hh);
  outer.quadraticCurveTo(-hw, hh, -hw, hh - r);
  outer.lineTo(-hw, -hh + r);
  outer.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const ihw = hw - thickness;
  const ihh = hh - thickness;
  const ir = Math.max(0.08, r - thickness);
  const hole = new THREE.Path();
  hole.moveTo(-ihw + ir, -ihh);
  hole.lineTo(ihw - ir, -ihh);
  hole.quadraticCurveTo(ihw, -ihh, ihw, -ihh + ir);
  hole.lineTo(ihw, ihh - ir);
  hole.quadraticCurveTo(ihw, ihh, ihw - ir, ihh);
  hole.lineTo(-ihw + ir, ihh);
  hole.quadraticCurveTo(-ihw, ihh, -ihw, ihh - ir);
  hole.lineTo(-ihw, -ihh + ir);
  hole.quadraticCurveTo(-ihw, -ihh, -ihw + ir, -ihh);

  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/** Creates an inner solid glazing/interior core matching the shell opening */
function createRoundedCoreGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const SunStudyCanvas: React.FC<SunStudyCanvasProps> = ({
  progress,
  isVisible,
  onWebGLError,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const visibleRef = useRef(isVisible);

  progressRef.current = progress;
  visibleRef.current = isVisible;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLError();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color('#fafafa');
    scene.background = bgColor;
    scene.fog = new THREE.Fog('#fafafa', 26, 65);

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / container.clientHeight,
      0.1,
      120
    );

    // Lighting
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.85);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#f0f6ff', '#d6d3cd', 0.6);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff8eb', 1.6);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 50;
    const d = 16;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Warm interior terrace bounce light (active at night)
    const terraceLight = new THREE.PointLight('#ffdf96', 0, 22, 1.5);
    terraceLight.position.set(0.5, 2.2, 4.5);
    scene.add(terraceLight);

    // Ground Plane & Architectural Grid
    const groundGeo = new THREE.PlaneGeometry(80, 80);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#fafafa',
      roughness: 0.95,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const gridHelper = new THREE.GridHelper(56, 42, '#d4d4d8', '#e5e7eb');
    gridHelper.position.y = 0.01;
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0;
    });
    scene.add(gridHelper);

    // Shared Materials
    const shellMat = new THREE.MeshStandardMaterial({
      color: '#f2f1ed',
      roughness: 0.65,
      metalness: 0.05,
      transparent: true,
      opacity: 0,
    });

    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#eae8e3',
      roughness: 0.85,
      metalness: 0.02,
      transparent: true,
      opacity: 0,
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#1b1f24',
      roughness: 0.15,
      metalness: 0.4,
      emissive: new THREE.Color('#ffe5a3'),
      emissiveIntensity: 0,
      transparent: true,
      opacity: 0,
    });

    const mullionMat = new THREE.MeshStandardMaterial({
      color: '#18181b',
      roughness: 0.45,
      metalness: 0.3,
      transparent: true,
      opacity: 0,
    });

    const wireMat = new THREE.LineBasicMaterial({
      color: '#18181b',
      transparent: true,
      opacity: 0,
    });

    const dimMat = new THREE.LineBasicMaterial({
      color: '#52525b',
      transparent: true,
      opacity: 0,
    });

    const treeMat = new THREE.MeshStandardMaterial({
      color: '#ededeb',
      roughness: 0.85,
      transparent: true,
      opacity: 0,
    });

    // Architectural Massing Group
    const archGroup = new THREE.Group();
    scene.add(archGroup);

    const addPartWithWire = (
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number],
      castShadow = true
    ) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      archGroup.add(mesh);

      const edges = new THREE.EdgesGeometry(geo, 22);
      const line = new THREE.LineSegments(edges, wireMat);
      line.position.set(...pos);
      archGroup.add(line);
      return mesh;
    };

    // Site Plinth & Walls
    addPartWithWire(new THREE.BoxGeometry(17.5, 0.45, 7.6), plinthMat, [0, 0.225, 0]);
    // Entry steps
    addPartWithWire(new THREE.BoxGeometry(2.2, 0.15, 0.9), plinthMat, [-2.2, 0.075, 4.1]);
    addPartWithWire(new THREE.BoxGeometry(2.2, 0.3, 0.5), plinthMat, [-2.2, 0.15, 3.85]);
    // Planters
    addPartWithWire(new THREE.BoxGeometry(2.6, 0.35, 0.75), mullionMat, [-4.3, 0.62, 3.1]);
    addPartWithWire(new THREE.BoxGeometry(4.2, 0.35, 0.75), mullionMat, [4.6, 0.62, 3.1]);
    // Perimeter Garden Walls
    addPartWithWire(new THREE.BoxGeometry(4.0, 1.5, 0.28), plinthMat, [-10.2, 0.75, -0.5]);
    addPartWithWire(new THREE.BoxGeometry(4.0, 1.5, 0.28), plinthMat, [10.2, 0.75, -0.5]);

    // Ground Floor Main Rounded Volume
    const gfShell = createRoundedShellGeometry(10.8, 2.75, 4.4, 0.85, 0.28);
    addPartWithWire(gfShell, shellMat, [1.8, 1.82, 0]);
    const gfCore = createRoundedCoreGeometry(10.15, 2.15, 3.8, 0.6);
    addPartWithWire(gfCore, glassMat, [1.8, 1.82, 0], false);

    // Ground Floor Left Wing
    const lwShell = createRoundedShellGeometry(3.8, 2.1, 3.8, 0.72, 0.26);
    addPartWithWire(lwShell, shellMat, [-5.7, 1.5, 0.2]);
    const lwCore = createRoundedCoreGeometry(3.2, 1.55, 3.2, 0.48);
    addPartWithWire(lwCore, glassMat, [-5.7, 1.5, 0.2], false);

    // Upper Cantilevered Rounded Volume
    const ufShell = createRoundedShellGeometry(9.6, 2.75, 4.2, 0.85, 0.28);
    addPartWithWire(ufShell, shellMat, [-0.9, 4.65, 0.2]);
    const ufCore = createRoundedCoreGeometry(8.95, 2.15, 3.6, 0.6);
    addPartWithWire(ufCore, glassMat, [-0.9, 4.65, 0.2], false);

    // Vertical Curtain-Wall Mullions (Upper & Ground)
    const mullionGeo = new THREE.BoxGeometry(0.08, 2.15, 0.12);
    for (let x = -4.8; x <= 3.1; x += 0.98) {
      addPartWithWire(mullionGeo, mullionMat, [x, 4.65, 2.02], true);
    }
    for (let x = -2.8; x <= 6.4; x += 1.02) {
      addPartWithWire(mullionGeo, mullionMat, [x, 1.82, 1.92], true);
    }

    // Stylized Volumetric Trees (Left & Right)
    const treePositions: [number, number, number, number][] = [
      [-8.6, 0, 2.2, 1.15],
      [-10.4, 0, 1.1, 0.85],
      [9.4, 0, 2.4, 1.05],
      [11.2, 0, 0.8, 0.9],
    ];
    treePositions.forEach(([tx, ty, tz, scale]) => {
      const trunkGeo = new THREE.CylinderGeometry(0.08 * scale, 0.11 * scale, 1.6 * scale, 10);
      addPartWithWire(trunkGeo, mullionMat, [tx, ty + 0.8 * scale, tz]);

      const canopyGeo = new THREE.SphereGeometry(0.95 * scale, 18, 14);
      addPartWithWire(canopyGeo, treeMat, [tx, ty + 2.1 * scale, tz]);
    });

    // Architectural Dimension Lines (28.00 width & +8.50 height)
    const dimPoints: number[] = [
      // Width line at y=7.1
      -12, 7.1, 0, 12, 7.1, 0,
      -12, 6.8, 0, -12, 7.4, 0,
      12, 6.8, 0, 12, 7.4, 0,
      // Height line at x=-13.2
      -13.2, 0, 0, -13.2, 6.0, 0,
      -13.5, 0, 0, -12.9, 0, 0,
      -13.5, 6.0, 0, -12.9, 6.0, 0,
    ];
    const dimGeo = new THREE.BufferGeometry();
    dimGeo.setAttribute('position', new THREE.Float32BufferAttribute(dimPoints, 3));
    const dimLines = new THREE.LineSegments(dimGeo, dimMat);
    scene.add(dimLines);

    // Handle Resize + Responsive Aspect Framing
    let currentAspect = (container.clientWidth || 1) / (container.clientHeight || 1);
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      currentAspect = w / h;
      camera.aspect = currentAspect;
      // Widen FOV slightly on narrow portrait screens so the full house fits cleanly
      camera.fov = currentAspect < 1 ? lerp(48, 36, Math.max(0, currentAspect)) : 36;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Animation Loop (suspended when offscreen, with smooth exponential damping)
    let rafId = 0;
    let smoothedP = progressRef.current;
    const tmpBg = new THREE.Color();
    const paperCol = new THREE.Color('#fafafa');
    const warmCol = new THREE.Color('#f4ede1');
    const duskCol = new THREE.Color('#2b2d33');
    const nightCol = new THREE.Color('#131316');

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!visibleRef.current) return;

      smoothedP += (progressRef.current - smoothedP) * 0.1;
      const p = smoothedP;

      // 1. Wireframe Reveal (0.0 -> 0.22) & Fade down at night
      const wireIn = smoothstep(0.0, 0.16, p);
      const wireOut = 1 - smoothstep(0.65, 0.85, p) * 0.88;
      wireMat.opacity = wireIn * wireOut * 0.75;

      // Dimension lines visible mainly in DRAWN phase
      dimMat.opacity = smoothstep(0.06, 0.15, p) * (1 - smoothstep(0.3, 0.45, p)) * 0.65;

      // 2. Solid Architecture Reveal (0.24 -> 0.45)
      const solidIn = smoothstep(0.24, 0.44, p);
      shellMat.opacity = solidIn;
      plinthMat.opacity = solidIn;
      glassMat.opacity = solidIn * 0.95;
      mullionMat.opacity = solidIn;
      treeMat.opacity = solidIn;

      // Grid opacity
      const gridAlpha = smoothstep(0.12, 0.28, p) * 0.55;
      gridMats.forEach((m) => {
        m.opacity = gridAlpha;
      });

      // 3. Camera Trajectory: Front Elevation -> Overhead Isometric -> Balanced Night Three-Quarter
      let camX = 0;
      let camY = 3.0;
      let camZ = 22.5;
      let lookY = 2.6;

      if (p < 0.35) {
        const t = smoothstep(0.05, 0.35, p);
        camX = lerp(0, 12.5, t);
        camY = lerp(3.0, 11.8, t);
        camZ = lerp(22.5, 16.5, t);
        lookY = lerp(2.8, 2.2, t);
      } else if (p < 0.75) {
        const t = smoothstep(0.35, 0.75, p);
        camX = lerp(12.5, 8.5, t);
        camY = lerp(11.8, 8.2, t);
        camZ = lerp(16.5, 17.5, t);
        lookY = lerp(2.2, 2.4, t);
      } else {
        const t = smoothstep(0.75, 0.96, p);
        camX = lerp(8.5, 1.8, t);
        camY = lerp(8.2, 4.2, t);
        camZ = lerp(17.5, 19.2, t);
        lookY = lerp(2.4, 2.5, t);
      }

      // Pull camera back proportionally on portrait mobile screens so house + trees stay framed
      const mobileDistScale = currentAspect < 1 ? Math.min(1.85, 1.05 / Math.max(currentAspect, 0.5)) : 1;
      camera.position.set(camX * mobileDistScale, camY * (0.92 + mobileDistScale * 0.08), camZ * mobileDistScale);
      camera.lookAt(0, lookY, 0);

      // 4. Sun Arc & Day -> Golden Hour -> Night Atmosphere
      const sunAngle = lerp(-0.35, Math.PI + 0.25, smoothstep(0.25, 0.82, p));
      sunLight.position.set(
        Math.cos(sunAngle) * 18,
        Math.max(2.5, Math.sin(sunAngle) * 18),
        10
      );

      if (p < 0.68) {
        tmpBg.copy(paperCol);
        sunLight.intensity = 1.55;
        ambientLight.intensity = 0.88;
      } else if (p < 0.78) {
        const t = (p - 0.68) / 0.1;
        tmpBg.copy(paperCol).lerp(warmCol, t);
        sunLight.intensity = lerp(1.55, 1.1, t);
        ambientLight.intensity = lerp(0.88, 0.6, t);
      } else if (p < 0.86) {
        const t = (p - 0.78) / 0.08;
        tmpBg.copy(warmCol).lerp(duskCol, t);
        sunLight.intensity = lerp(1.1, 0.25, t);
        ambientLight.intensity = lerp(0.6, 0.22, t);
      } else {
        const t = Math.min(1, (p - 0.86) / 0.1);
        tmpBg.copy(duskCol).lerp(nightCol, t);
        sunLight.intensity = lerp(0.25, 0.08, t);
        ambientLight.intensity = lerp(0.22, 0.14, t);
      }

      scene.background = tmpBg;
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.copy(tmpBg);
      }
      groundMat.color.copy(tmpBg);

      // 5. Interior Warm Glow at Night (0.76 -> 0.94)
      const glow = smoothstep(0.76, 0.93, p);
      glassMat.emissiveIntensity = glow * 2.1;
      terraceLight.intensity = glow * 14.0;

      // Darken shell slightly at night for contrast
      const shellShade = lerp(0.95, 0.22, smoothstep(0.76, 0.92, p));
      shellMat.color.setRGB(shellShade, shellShade * 0.99, shellShade * 0.97);
      plinthMat.color.setRGB(shellShade * 0.95, shellShade * 0.94, shellShade * 0.92);
      treeMat.color.setRGB(shellShade * 0.92, shellShade * 0.92, shellShade * 0.92);

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
};
