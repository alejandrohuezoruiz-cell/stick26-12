import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getPaintedMaterial, addSelectiveInkOutline } from '../materials/painted.js';
import { mulberry32 } from '../timeline.js';

/**
 * Luminous night sky texture (#2d4b82 -> #547ec2) with glowing full moon and soft clouds.
 * ZERO pure black #000000 so heroFlow's head & backwards cap pop cleanly.
 */
function createNightSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#223b6b');
  g.addColorStop(0.52, '#2d4b82');
  g.addColorStop(1, '#5882c4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const rng = mulberry32(4109);
  for (let i = 0; i < 42; i++) {
    const sx = rng() * 512;
    const sy = rng() * 310;
    const sr = 1.4 + rng() * 2.2;
    ctx.fillStyle = `rgba(255, 250, 224, ${0.48 + rng() * 0.45})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  const mx = 348;
  const my = 152;
  const halo = ctx.createRadialGradient(mx, my, 32, mx, my, 128);
  halo.addColorStop(0, 'rgba(255, 244, 198, 0.85)');
  halo.addColorStop(0.45, 'rgba(186, 214, 255, 0.34)');
  halo.addColorStop(1, 'rgba(45, 75, 130, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, 128, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff5cc';
  ctx.beginPath();
  ctx.arc(mx, my, 48, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(218, 204, 156, 0.32)';
  ctx.beginPath();
  ctx.arc(mx - 14, my - 8, 10, 0, Math.PI * 2);
  ctx.arc(mx + 12, my + 12, 12, 0, Math.PI * 2);
  ctx.fill();

  const drawCloud = (cx, cy, sc) => {
    ctx.fillStyle = 'rgba(216, 232, 255, 0.78)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 56 * sc, 20 * sc, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 28 * sc, cy - 10 * sc, 28 * sc, 18 * sc, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 18 * sc, cy - 12 * sc, 34 * sc, 22 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(150, 220, 1.0);
  drawCloud(365, 360, 0.85);
  drawCloud(140, 395, 0.78);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Bright sunny morning sky texture for the safe ending beat (s22..s24) and Zone 3 exterior.
 */
function createMorningSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#6db3eb');
  g.addColorStop(0.62, '#a7d6f7');
  g.addColorStop(1, '#e8f5ff');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const sx = 355;
  const sy = 135;
  const halo = ctx.createRadialGradient(sx, sy, 28, sx, sy, 130);
  halo.addColorStop(0, 'rgba(255, 244, 176, 0.92)');
  halo.addColorStop(0.5, 'rgba(255, 232, 148, 0.35)');
  halo.addColorStop(1, 'rgba(167, 214, 247, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sx, sy, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff0a6';
  ctx.beginPath();
  ctx.arc(sx, sy, 48, 0, Math.PI * 2);
  ctx.fill();

  const drawCloud = (cx, cy, sc) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 58 * sc, 20 * sc, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 26 * sc, cy - 11 * sc, 28 * sc, 18 * sc, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 22 * sc, cy - 14 * sc, 34 * sc, 21 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(140, 170, 1.05);
  drawCloud(310, 310, 0.9);
  drawCloud(110, 385, 0.8);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Light blue-gray modern striped wallpaper texture (matte, luminous behind dark head!).
 */
function createWallpaperTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#a6bdd9';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical luminous stripes
  for (let x = 0; x < 512; x += 64) {
    ctx.fillStyle = 'rgba(220, 232, 248, 0.28)';
    ctx.fillRect(x, 0, 30, 512);
    ctx.fillStyle = 'rgba(130, 158, 194, 0.14)';
    ctx.fillRect(x + 30, 0, 2, 512);
  }

  // Soft painterly brush flecks
  const rng = mulberry32(3311);
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.03 + rng() * 0.04})`;
    ctx.fillRect(rng() * 512, rng() * 512, 24 + rng() * 48, 6 + rng() * 14);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/**
 * Crisp retro geometric poster texture for bedroom decor.
 */
function createWallPosterTexture() {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 420;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, '#ffd27a');
  g.addColorStop(0.55, '#ff865e');
  g.addColorStop(1, '#5878b8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 420);

  // Big bright cream sun
  ctx.fillStyle = '#fff5cf';
  ctx.beginPath();
  ctx.arc(160, 168, 76, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal stripe cutouts across sun
  ctx.fillStyle = '#ff9863';
  ctx.fillRect(60, 184, 200, 10);
  ctx.fillRect(60, 204, 200, 12);
  ctx.fillRect(60, 226, 200, 14);

  // Stylized wave mountains
  ctx.fillStyle = '#3b588f';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.lineTo(108, 242);
  ctx.lineTo(205, 305);
  ctx.lineTo(320, 250);
  ctx.lineTo(320, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff5cf';
  ctx.font = '900 32px "Poppins", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NOCHE', 160, 366);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crisp painted smartphone screen texture supporting normal, overheating orange, and thermal warning states.
 */
function createPhoneScreenTexture(mode = 'video') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (mode === 'orange') {
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#ffae3b');
    g.addColorStop(0.55, '#ff5d1f');
    g.addColorStop(1, '#d92f1e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);

    ctx.strokeStyle = '#fff3d4';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, 216, 472);

    ctx.fillStyle = '#fff5d6';
    ctx.beginPath();
    ctx.roundRect(78, 186, 100, 148, 14);
    ctx.fill();
    ctx.fillRect(108, 166, 40, 20);

    ctx.fillStyle = '#d92f1e';
    ctx.beginPath();
    ctx.moveTo(142, 210);
    ctx.lineTo(106, 266);
    ctx.lineTo(132, 266);
    ctx.lineTo(114, 318);
    ctx.lineTo(154, 256);
    ctx.lineTo(128, 256);
    ctx.closePath();
    ctx.fill();
  } else if (mode === 'warning') {
    ctx.fillStyle = '#2a1822';
    ctx.fillRect(0, 0, 256, 512);
    const g = ctx.createRadialGradient(128, 224, 20, 128, 224, 180);
    g.addColorStop(0, '#ff4d3b');
    g.addColorStop(1, '#3b1520');
    ctx.fillStyle = g;
    ctx.fillRect(12, 12, 232, 488);

    ctx.fillStyle = '#ffd84a';
    ctx.strokeStyle = '#11131a';
    ctx.lineWidth = 12;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 108);
    ctx.lineTo(208, 260);
    ctx.lineTo(48, 260);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#11131a';
    ctx.fillRect(120, 152, 16, 62);
    ctx.beginPath();
    ctx.arc(128, 234, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff5e0';
    ctx.font = '900 32px "Poppins", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('¡ALERTA!', 128, 326);
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#ffd84a';
    ctx.fillText('ALTA TEMP.', 128, 366);

    ctx.fillStyle = '#1a1218';
    ctx.beginPath();
    ctx.roundRect(42, 404, 172, 22, 11);
    ctx.fill();
    ctx.fillStyle = '#ff4d3b';
    ctx.beginPath();
    ctx.roundRect(44, 406, 98, 18, 9);
    ctx.fill();
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#4bb9ff');
    g.addColorStop(0.65, '#3b6fe0');
    g.addColorStop(1, '#263f8c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);

    ctx.fillStyle = '#ffd84a';
    ctx.beginPath();
    ctx.arc(128, 220, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#182442';
    ctx.beginPath();
    ctx.moveTo(114, 194);
    ctx.lineTo(156, 220);
    ctx.lineTo(114, 246);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(32, 340, 192, 12);
    ctx.fillStyle = '#ffd84a';
    ctx.fillRect(32, 340, 110, 12);

    ctx.fillStyle = '#47d97b';
    ctx.beginPath();
    ctx.roundRect(78, 420, 100, 32, 16);
    ctx.fill();
    ctx.fillStyle = '#11131a';
    ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('82%', 128, 442);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Painted lithium-ion battery pouch label texture (normal, hot, or cracked red).
 */
function createBatteryLabelTexture(state = 'normal') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');

  if (state === 'cracked') {
    const g = ctx.createLinearGradient(0, 0, 512, 384);
    g.addColorStop(0, '#9c1c1c');
    g.addColorStop(0.5, '#c92a22');
    g.addColorStop(1, '#7a161b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 384);
  } else if (state === 'hot') {
    const g = ctx.createLinearGradient(0, 0, 512, 384);
    g.addColorStop(0, '#ff8e2b');
    g.addColorStop(0.5, '#f04324');
    g.addColorStop(1, '#d9281c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 384);
  } else {
    const g = ctx.createLinearGradient(0, 0, 512, 384);
    g.addColorStop(0, '#8ba6bf');
    g.addColorStop(0.5, '#b6cadb');
    g.addColorStop(1, '#7793ad');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 384);
  }

  ctx.strokeStyle = '#181b24';
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 492, 364);

  ctx.fillStyle = state === 'normal' ? '#2c415c' : '#261414';
  ctx.fillRect(18, 250, 476, 86);

  ctx.fillStyle = state === 'normal' ? '#11131a' : '#fff5de';
  ctx.font = '900 84px "Poppins", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Li-ION', 256, 134);

  ctx.fillStyle = '#ffd84a';
  ctx.font = '800 38px "JetBrains Mono", monospace';
  ctx.fillText(state === 'cracked' ? 'CRÍTICO 98°C' : state === 'hot' ? 'CALOR 72°C' : '3.85V · 5000mAh', 256, 294);

  if (state === 'cracked') {
    ctx.strokeStyle = '#181214';
    ctx.lineWidth = 10;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(96, 40);
    ctx.lineTo(148, 128);
    ctx.lineTo(118, 198);
    ctx.lineTo(205, 255);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(392, 36);
    ctx.lineTo(324, 118);
    ctx.lineTo(366, 178);
    ctx.lineTo(304, 240);
    ctx.stroke();

    ctx.strokeStyle = '#ffe14d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(148, 128);
    ctx.lineTo(188, 162);
    ctx.moveTo(324, 118);
    ctx.lineTo(286, 152);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Helper to create stylized 3D arrow for heat (red/yellow) or cool airflow (cyan).
 */
function buildFlowArrow({ color = '#ff3b30', length = 0.72, radius = 0.045, emissive = '#d9281c' } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: 0.45,
    roughness: 0.85,
    metalness: 0.0,
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length * 0.68, 10), mat);
  shaft.position.y = -length * 0.14;
  addSelectiveInkOutline(shaft, 1.12, 0x11131a);

  const head = new THREE.Mesh(new THREE.ConeGeometry(radius * 2.5, length * 0.42, 12), mat);
  head.position.y = length * 0.34;
  addSelectiveInkOutline(head, 1.10, 0x11131a);

  g.add(shaft, head);
  return g;
}

/**
 * Helper to create vivid cartoon layered flame tongues (orange + yellow core).
 */
function buildCartoonFlameCluster(scale = 1.0) {
  const g = new THREE.Group();
  const outerMat = new THREE.MeshStandardMaterial({
    color: '#ff6a1a',
    emissive: '#ff4800',
    emissiveIntensity: 0.95,
    roughness: 0.82,
    metalness: 0.0,
  });
  const midMat = new THREE.MeshStandardMaterial({
    color: '#ffa026',
    emissive: '#ff7b00',
    emissiveIntensity: 1.0,
    roughness: 0.82,
    metalness: 0.0,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: '#ffeb70',
    emissive: '#ffc400',
    emissiveIntensity: 1.05,
    roughness: 0.82,
    metalness: 0.0,
  });

  const defs = [
    [0, 0.44, 0, 0.28, 0.98, outerMat, 0],
    [-0.24, 0.32, 0.08, 0.22, 0.72, midMat, 0.24],
    [0.26, 0.34, -0.05, 0.22, 0.76, midMat, -0.26],
    [-0.10, 0.28, 0.14, 0.16, 0.56, coreMat, 0.12],
    [0.12, 0.28, 0.12, 0.16, 0.52, coreMat, -0.14],
    [0.0, 0.58, -0.08, 0.18, 0.68, coreMat, 0.05],
  ];
  for (const [fx, fy, fz, fr, fh, fm, rz] of defs) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(fr, fh, 10), fm);
    cone.position.set(fx, fy, fz);
    cone.rotation.z = rz;
    addSelectiveInkOutline(cone, 1.07, 0x11131a);
    g.add(cone);
  }
  g.scale.setScalar(scale);
  return g;
}

/**
 * Helper to build a cozy matte cartoon house for the Sunny Morning neighborhood zone.
 */
function buildNeighborhoodHouse({ wallColor = '#efe8d8', roofColor = '#b8533b', trimColor = '#ffffff', seed = 100 } = {}) {
  const g = new THREE.Group();
  const wallMat = getPaintedMaterial({ baseColor: wallColor, accentColor: '#d9cfbc', pattern: 'brush', seed, roughness: 0.92, metalness: 0.0, inkLines: false });
  const roofMat = getPaintedMaterial({ baseColor: roofColor, accentColor: '#8c3723', pattern: 'brush', seed: seed + 7, roughness: 0.92, metalness: 0.0, inkLines: false });
  const trimMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.92, metalness: 0.0 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#78b4e6', roughness: 0.85, metalness: 0.0 });
  const doorMat = new THREE.MeshStandardMaterial({ color: '#6b472d', roughness: 0.92, metalness: 0.0 });

  const body = new THREE.Mesh(new RoundedBoxGeometry(4.4, 3.2, 3.8, 2, 0.06), wallMat);
  body.position.y = 1.6;
  body.castShadow = true;
  body.receiveShadow = true;
  addSelectiveInkOutline(body, 1.015, 0x11131a);
  g.add(body);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.55, 2.2, 4), roofMat);
  roof.position.y = 4.25;
  roof.rotation.y = Math.PI * 0.25;
  roof.castShadow = true;
  addSelectiveInkOutline(roof, 1.018, 0x11131a);
  g.add(roof);

  const door = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.55, 0.1), doorMat);
  door.position.set(0, 0.78, 1.92);
  g.add(door);

  for (const wx of [-1.25, 1.25]) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.96, 0.1), trimMat);
    frame.position.set(wx, 1.85, 1.92);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.12), glassMat);
    pane.position.set(wx, 1.85, 1.93);
    g.add(frame, pane);
  }
  return g;
}

/**
 * Helper to build a stylized matte tree.
 */
function buildMatteTree(height = 3.6, color = '#4d8f56', seed = 202) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.22, height * 0.44, 8),
    getPaintedMaterial({ baseColor: '#7a5436', accentColor: '#593b24', pattern: 'wood-planks', seed, roughness: 0.92, metalness: 0.0 })
  );
  trunk.position.y = height * 0.22;
  trunk.castShadow = true;
  g.add(trunk);

  const leafMat = getPaintedMaterial({ baseColor: color, accentColor: '#3a7042', pattern: 'brush', seed: seed + 11, roughness: 0.92, metalness: 0.0, inkLines: false });
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(height * 0.36, 1), leafMat);
  crown.position.y = height * 0.68;
  crown.castShadow = true;
  addSelectiveInkOutline(crown, 1.03, 0x11131a);
  g.add(crown);
  return g;
}

/**
 * Continuous 180m × 180m 3D world (`bedroomChargeWorld`), 100% matte (roughness: 0.92), zero pure black #000000!
 * 3 Connected Zones:
 * 1. Cozy Enclosed Modern Bedroom ([0, 0, 0]) — full ceiling, luminous light blue-gray wallpaper, warm wood floor,
 *    shelf with books, poster, bed centered at [0, 0, -1.0] (mattress top EXACTLY y = 0.54),
 *    nightstand with lamp, wall outlet + thick black frayed charging cable with exposed copper strands & sparks!
 * 2. Phone Thermal Cutaway Zone ([28, 0, -16]) — giant cutaway phone & Li-ION battery (72°C -> 98°C), foam drop, trapped red heat arrows, swelling/cracking
 * 3. Sunny Morning Neighborhood ([-26, 0, -18]) — bright morning houses, lawns, trees, sunlit backdrop
 */
export function buildBedroomChargeWorld() {
  const group = new THREE.Group();
  group.name = 'set_bedroomChargeWorld';

  // =========================================================================
  // CONTINUOUS 180m × 180m MATTE WORLD BASE (sits cleanly under exterior zones)
  // =========================================================================
  const worldGroundMat = getPaintedMaterial({
    baseColor: '#6ea378',
    accentColor: '#558760',
    pattern: 'brush',
    repeat: [12, 12],
    seed: 9101,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
    grimeBottom: false,
  });
  const worldGround = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), worldGroundMat);
  worldGround.rotation.x = -Math.PI / 2;
  worldGround.position.set(0, -0.06, -10);
  worldGround.receiveShadow = true;
  group.add(worldGround);

  // Distant soft hills around far horizon
  const hillMat = getPaintedMaterial({
    baseColor: '#5a8e72',
    accentColor: '#48755d',
    pattern: 'brush',
    seed: 9105,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
  });
  for (const [hx, hz, hr, hh] of [
    [-52, -55, 22, 10],
    [0, -68, 28, 12],
    [54, -52, 24, 11],
  ]) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(hr, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), hillMat);
    hill.scale.set(1.2, hh / hr, 0.85);
    hill.position.set(hx, -0.2, hz);
    group.add(hill);
  }

  // Shared matte textures & materials
  const woodFloorMat = getPaintedMaterial({
    baseColor: '#b58454',
    accentColor: '#8d6138',
    pattern: 'wood-planks',
    repeat: [4, 4],
    seed: 9201,
    roughness: 0.92,
    metalness: 0.0,
    grimeBottom: false,
  });
  const oakMat = getPaintedMaterial({
    baseColor: '#9c6a3e',
    accentColor: '#734a26',
    pattern: 'wood-planks',
    seed: 9202,
    roughness: 0.92,
    metalness: 0.0,
  });
  const wallpaperTex = createWallpaperTexture();
  const wallpaperMat = new THREE.MeshStandardMaterial({
    map: wallpaperTex,
    roughness: 0.92,
    metalness: 0.0,
  });
  const sideWallMat = new THREE.MeshStandardMaterial({
    color: '#c9d7ea',
    roughness: 0.92,
    metalness: 0.0,
  });
  const ceilingMat = new THREE.MeshStandardMaterial({
    color: '#e5ebf4',
    roughness: 0.92,
    metalness: 0.0,
  });
  const creamTrimMat = new THREE.MeshStandardMaterial({
    color: '#edf1f7',
    roughness: 0.92,
    metalness: 0.0,
  });

  // =========================================================================
  // ZONE 1: COZY ENCLOSED MODERN BEDROOM ([0, 0, 0])
  // =========================================================================
  const bedroom = new THREE.Group();
  bedroom.name = 'zone_bedroom';

  // Full hardwood floor covering entire room (no green ground visible inside!)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.08, 12.2), woodFloorMat);
  floor.position.set(0, -0.04, 2.8);
  floor.receiveShadow = true;
  bedroom.add(floor);

  // Soft muted blue-gray rug sitting flat on hardwood right under standing heroFlow ([0, 0, 1.2])
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(1.95, 36),
    getPaintedMaterial({
      baseColor: '#7893bd',
      accentColor: '#5e79a3',
      pattern: 'brush',
      seed: 9210,
      roughness: 0.92,
      metalness: 0.0,
      inkLines: false,
    })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.0, 0.008, 1.05);
  rug.receiveShadow = true;
  bedroom.add(rug);

  // Complete enclosed walls (no holes, zero dark background peeking through!)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 5.7, 0.28), wallpaperMat);
  backWall.position.set(0, 2.85, -2.85);
  backWall.receiveShadow = true;
  bedroom.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.7, 12.2), sideWallMat);
  leftWall.position.set(-4.45, 2.85, 3.1);
  leftWall.receiveShadow = true;
  bedroom.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.7, 12.2), sideWallMat);
  rightWall.position.set(4.45, 2.85, 3.1);
  rightWall.receiveShadow = true;
  bedroom.add(rightWall);

  // Front enclosing wall far enough behind cameras (z = 8.9) so pullbacks stay inside the cozy room!
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 5.7, 0.28), sideWallMat);
  frontWall.position.set(0, 2.85, 8.9);
  bedroom.add(frontWall);

  // COMPLETE ENCLOSED CEILING (y = 5.6, ZERO black gaps!)
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 12.2), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 5.6, 3.1);
  ceiling.receiveShadow = true;
  bedroom.add(ceiling);

  // Subtle decorative wood crown molding beams on ceiling + baseboards
  for (const bz of [-2.68, 0.6, 4.0]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.14, 0.22), creamTrimMat);
    beam.position.set(0, 5.52, bz);
    bedroom.add(beam);
  }
  const backBaseboard = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.28, 0.34), creamTrimMat);
  backBaseboard.position.set(0, 0.14, -2.82);
  bedroom.add(backBaseboard);
  for (const wx of [-4.4, 4.4]) {
    const sideBase = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 12.0), creamTrimMat);
    sideBase.position.set(wx, 0.14, 3.1);
    bedroom.add(sideBase);
  }

  // Cute round modern ceiling lamp fixture (soft warm glow)
  const ceilBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.48, 0.12, 20),
    new THREE.MeshStandardMaterial({ color: '#fff3cf', emissive: '#ffcf80', emissiveIntensity: 0.65, roughness: 0.9, metalness: 0.0 })
  );
  ceilBase.position.set(0, 5.52, -0.4);
  bedroom.add(ceilBase);

  // --- BEDROOM DOOR on right wall (for fleeing heroFlow in s21) ---
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.55, 1.38), creamTrimMat);
  doorFrame.position.set(4.28, 1.28, 0.78);
  const doorLeaf = new THREE.Mesh(new RoundedBoxGeometry(0.12, 2.38, 1.18, 2, 0.03), oakMat);
  doorLeaf.position.set(4.24, 1.2, 0.78);
  addSelectiveInkOutline(doorLeaf, 1.018, 0x11131a);
  const doorKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 8),
    new THREE.MeshStandardMaterial({ color: '#e6b84c', roughness: 0.85, metalness: 0.0 })
  );
  doorKnob.position.set(4.12, 1.12, 0.36);
  bedroom.add(doorFrame, doorLeaf, doorKnob);

  // --- BIG WINDOW on back wall (luminous night moon sky, swappable morning sky!) ---
  const windowGroup = new THREE.Group();
  windowGroup.name = 'bedroom_window';
  const nightPane = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 1.82), new THREE.MeshBasicMaterial({ map: createNightSkyTexture() }));
  nightPane.name = 'window_sky_night';
  nightPane.position.set(-0.2, 2.75, -2.67);
  windowGroup.add(nightPane);

  const morningPane = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 1.82), new THREE.MeshBasicMaterial({ map: createMorningSkyTexture() }));
  morningPane.name = 'window_sky_morning';
  morningPane.position.set(-0.2, 2.75, -2.66);
  morningPane.visible = false;
  windowGroup.add(morningPane);

  for (const [fx, fy, fw, fh] of [
    [-0.2, 3.7, 2.82, 0.14],
    [-0.2, 1.8, 2.82, 0.14],
    [-1.52, 2.75, 0.14, 2.04],
    [1.12, 2.75, 0.14, 2.04],
    [-0.2, 2.75, 0.08, 1.82],
    [-0.2, 2.75, 2.55, 0.08],
  ]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.18), creamTrimMat);
    bar.position.set(fx, fy, -2.62);
    windowGroup.add(bar);
  }
  const curtainMat = getPaintedMaterial({ baseColor: '#6988ba', accentColor: '#5270a1', pattern: 'brush', seed: 9220, roughness: 0.92, metalness: 0.0, inkLines: false });
  for (const cx of [-1.72, 1.32]) {
    const curt = new THREE.Mesh(new RoundedBoxGeometry(0.46, 2.38, 0.14, 2, 0.06), curtainMat);
    curt.position.set(cx, 2.7, -2.54);
    windowGroup.add(curt);
  }
  bedroom.add(windowGroup);

  // --- WALL SHELF WITH BOOKS & PLANT (`estante_pared`, back-left wall) ---
  const shelf = new THREE.Group();
  shelf.name = 'estante_pared';
  shelf.position.set(-2.68, 2.48, -2.54);
  const plank = new THREE.Mesh(new RoundedBoxGeometry(1.38, 0.1, 0.34, 2, 0.02), oakMat);
  plank.castShadow = true;
  addSelectiveInkOutline(plank, 1.022, 0x11131a);
  shelf.add(plank);
  // Colorful upright books
  for (const [bx, bh, bc] of [
    [-0.48, 0.34, '#d9534f'],
    [-0.35, 0.42, '#ffd84a'],
    [-0.22, 0.32, '#4ea38a'],
    [-0.08, 0.38, '#5882c4'],
  ]) {
    const book = new THREE.Mesh(
      new RoundedBoxGeometry(0.11, bh, 0.22, 2, 0.015),
      new THREE.MeshStandardMaterial({ color: bc, roughness: 0.92, metalness: 0.0 })
    );
    book.position.set(bx, 0.05 + bh * 0.5, 0);
    addSelectiveInkOutline(book, 1.04, 0x11131a);
    shelf.add(book);
  }
  // Tiny potted succulent on right side of shelf
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.085, 0.18, 12),
    new THREE.MeshStandardMaterial({ color: '#c96b47', roughness: 0.92, metalness: 0.0 })
  );
  pot.position.set(0.38, 0.14, 0);
  const leaf = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.14, 0),
    new THREE.MeshStandardMaterial({ color: '#589e5a', roughness: 0.92, metalness: 0.0 })
  );
  leaf.position.set(0.38, 0.3, 0);
  addSelectiveInkOutline(pot, 1.04, 0x11131a);
  addSelectiveInkOutline(leaf, 1.05, 0x11131a);
  shelf.add(pot, leaf);
  bedroom.add(shelf);

  // --- FRAMED RETRO POSTER (`poster_pared`, back-right wall) ---
  const posterGroup = new THREE.Group();
  posterGroup.name = 'poster_pared';
  posterGroup.position.set(2.42, 2.58, -2.68);
  const pFrame = new THREE.Mesh(new RoundedBoxGeometry(1.12, 1.42, 0.07, 2, 0.02), oakMat);
  addSelectiveInkOutline(pFrame, 1.022, 0x11131a);
  const pArt = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 1.24),
    new THREE.MeshBasicMaterial({ map: createWallPosterTexture() })
  );
  pArt.position.z = 0.04;
  posterGroup.add(pFrame, pArt);
  bedroom.add(posterGroup);

  // --- WALL OUTLET & PLUG BRICK (back wall between bed & nightstand) ---
  const outlet = new THREE.Group();
  outlet.name = 'enchufe_pared';
  const plate = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.42, 0.05, 2, 0.015), creamTrimMat);
  plate.position.set(1.52, 0.56, -2.68);
  addSelectiveInkOutline(plate, 1.05, 0x11131a);
  const brick = new THREE.Mesh(
    new RoundedBoxGeometry(0.18, 0.22, 0.16, 2, 0.025),
    new THREE.MeshStandardMaterial({ color: '#e9eef6', roughness: 0.9, metalness: 0.0 })
  );
  brick.position.set(1.52, 0.56, -2.59);
  addSelectiveInkOutline(brick, 1.06, 0x11131a);
  outlet.add(plate, brick);
  bedroom.add(outlet);

  // --- HORIZONTAL FIXED BED (`bed_group`) CENTERED AT [0, 0, -1.0] ---
  // EXACT mattress top surface: y = 0.54!
  const bedGroup = new THREE.Group();
  bedGroup.name = 'bed_group';

  const bedFrame = new THREE.Mesh(new RoundedBoxGeometry(2.68, 0.30, 1.58, 2, 0.04), oakMat);
  bedFrame.position.set(0.0, 0.15, -1.0);
  bedFrame.castShadow = true;
  bedFrame.receiveShadow = true;
  addSelectiveInkOutline(bedFrame, 1.015, 0x11131a);
  bedGroup.add(bedFrame);

  const headboard = new THREE.Mesh(new RoundedBoxGeometry(0.18, 1.24, 1.66, 2, 0.04), oakMat);
  headboard.position.set(-1.32, 0.62, -1.0);
  headboard.castShadow = true;
  addSelectiveInkOutline(headboard, 1.018, 0x11131a);
  bedGroup.add(headboard);

  const footboard = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.64, 1.64, 2, 0.04), oakMat);
  footboard.position.set(1.32, 0.32, -1.0);
  footboard.castShadow = true;
  addSelectiveInkOutline(footboard, 1.018, 0x11131a);
  bedGroup.add(footboard);

  // Cream mattress: center y = 0.41, height = 0.26 -> top EXACTLY y = 0.54!
  const mattress = new THREE.Mesh(
    new RoundedBoxGeometry(2.50, 0.26, 1.46, 3, 0.06),
    new THREE.MeshStandardMaterial({ color: '#f4f0e6', roughness: 0.92, metalness: 0.0 })
  );
  mattress.position.set(0.0, 0.41, -1.0);
  mattress.receiveShadow = true;
  mattress.castShadow = true;
  bedGroup.add(mattress);

  // Sky-blue blanket covering right half of mattress cleanly (top ~y = 0.59)
  const blanketMat = getPaintedMaterial({
    baseColor: '#7cb0e8',
    accentColor: '#5c93cf',
    pattern: 'brush',
    seed: 9230,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
  });
  const blanket = new THREE.Mesh(new RoundedBoxGeometry(1.56, 0.22, 1.50, 3, 0.08), blanketMat);
  blanket.name = 'cobija_cama';
  blanket.position.set(0.42, 0.48, -1.0);
  blanket.castShadow = true;
  blanket.receiveShadow = true;
  addSelectiveInkOutline(blanket, 1.016, 0x11131a);
  bedGroup.add(blanket);

  // --- HERO FLUFFY WHITE PILLOW (`almohada_hero`) ---
  const pillowGroup = new THREE.Group();
  pillowGroup.name = 'almohada_hero';
  pillowGroup.position.set(-0.78, 0.67, -1.0);

  const pillowShell = new THREE.Mesh(
    new RoundedBoxGeometry(0.82, 0.28, 1.12, 4, 0.12),
    new THREE.MeshStandardMaterial({ color: '#f8f6f0', roughness: 0.92, metalness: 0.0 })
  );
  pillowShell.name = 'pillow_outer_shell';
  pillowShell.castShadow = true;
  pillowShell.receiveShadow = true;
  addSelectiveInkOutline(pillowShell, 1.026, 0x11131a);
  pillowGroup.add(pillowShell);

  const pillowHeatGlow = new THREE.Mesh(
    new RoundedBoxGeometry(0.86, 0.31, 1.16, 4, 0.13),
    new THREE.MeshStandardMaterial({
      color: '#ff6e24',
      emissive: '#ff4800',
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.42,
      roughness: 0.9,
      metalness: 0.0,
    })
  );
  pillowHeatGlow.name = 'pillow_heat_glow';
  pillowHeatGlow.visible = false;
  pillowGroup.add(pillowHeatGlow);

  // Internal bouncing red heat arrows inside pillow (preserved by X-ray!)
  const pHeatArrows = new THREE.Group();
  pHeatArrows.name = 'pillow_heat_arrows';
  pHeatArrows.visible = false;
  pHeatArrows.userData.isInternal = true;
  for (const [ax, ay, az, rx, rz] of [
    [-0.16, 0.02, 0.14, 0, -0.5],
    [0.14, 0.05, 0.16, 0.3, 0.6],
    [0.0, -0.02, -0.1, -0.3, 2.8],
  ]) {
    const arr = buildFlowArrow({ color: '#ff3b30', emissive: '#ff2214', length: 0.36, radius: 0.025 });
    arr.position.set(ax, ay, az);
    arr.rotation.set(rx, 0, rz);
    arr.traverse((c) => { c.userData.isInternal = true; });
    pHeatArrows.add(arr);
  }
  pillowGroup.add(pHeatArrows);

  // Vivid cartoon flames rising from almohada_hero (s18..s21)
  const pillowFlames = buildCartoonFlameCluster(1.28);
  pillowFlames.name = 'pillow_flames';
  pillowFlames.position.set(0.08, 0.12, 0.05);
  pillowFlames.visible = false;
  pillowGroup.add(pillowFlames);

  // Soft warm wisps rising gently above pillow (NOT chunky gray plastic balls!)
  const pSmoke = new THREE.Group();
  pSmoke.name = 'pillow_smoke_plumes';
  pSmoke.visible = false;
  const smokeMatP = new THREE.MeshBasicMaterial({ color: '#f5b88a', transparent: true, opacity: 0.38, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.16 + i * 0.04, 12, 10), smokeMatP);
    puff.position.set(Math.sin(i * 1.6) * 0.18, 0.36 + i * 0.24, Math.cos(i * 1.2) * 0.1);
    pSmoke.add(puff);
  }
  pillowGroup.add(pSmoke);

  bedGroup.add(pillowGroup);
  bedroom.add(bedGroup);

  // --- HARD WOOD NIGHTSTAND / BURÓ (`buro_madera`) ---
  // Top surface EXACTLY y = 0.72!
  const buro = new THREE.Group();
  buro.name = 'buro_madera';
  buro.position.set(2.05, 0, -1.22);

  const buroBody = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.70, 0.84, 2, 0.03), oakMat);
  buroBody.position.y = 0.35;
  buroBody.castShadow = true;
  buroBody.receiveShadow = true;
  addSelectiveInkOutline(buroBody, 1.02, 0x11131a);
  buro.add(buroBody);

  const buroTop = new THREE.Mesh(
    new RoundedBoxGeometry(1.16, 0.06, 0.92, 2, 0.02),
    getPaintedMaterial({ baseColor: '#ba8550', accentColor: '#8d5e31', pattern: 'wood-planks', seed: 9240, roughness: 0.92, metalness: 0.0 })
  );
  buroTop.position.y = 0.70;
  buroTop.castShadow = true;
  buroTop.receiveShadow = true;
  addSelectiveInkOutline(buroTop, 1.02, 0x11131a);
  buro.add(buroTop);

  const buroKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 10, 8),
    new THREE.MeshStandardMaterial({ color: '#e6b84c', roughness: 0.85, metalness: 0.0 })
  );
  buroKnob.position.set(0, 0.44, 0.44);
  buro.add(buroKnob);

  // Warm bedside lamp (`lampara_buro`)
  const lampStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.13, 0.26, 12),
    new THREE.MeshStandardMaterial({ color: '#d49a4c', roughness: 0.92, metalness: 0.0 })
  );
  lampStem.position.set(0.28, 0.86, -0.18);
  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.26, 0.30, 16),
    new THREE.MeshStandardMaterial({
      color: '#fff1c4',
      emissive: '#ffb84d',
      emissiveIntensity: 0.72,
      roughness: 0.92,
      metalness: 0.0,
    })
  );
  lampShade.position.set(0.28, 1.14, -0.18);
  addSelectiveInkOutline(lampShade, 1.03, 0x11131a);
  buro.add(lampStem, lampShade);

  // Fresh cyan cooling breeze arrows over the hard nightstand (s23!)
  const deskAir = new THREE.Group();
  deskAir.name = 'aire_fresco_mesa';
  deskAir.visible = false;
  for (const [ax, ay, az] of [
    [-0.22, 1.0, 0.08],
    [-0.12, 1.18, -0.05],
    [0.02, 0.96, 0.22],
  ]) {
    const arr = buildFlowArrow({ color: '#47e4ff', emissive: '#1ca8e8', length: 0.56, radius: 0.032 });
    arr.position.set(ax, ay, az);
    arr.rotation.z = -Math.PI * 0.46;
    deskAir.add(arr);
  }
  buro.add(deskAir);
  bedroom.add(buro);

  // --- HERO SMARTPHONE (`celular_hero`) ---
  const phoneGroup = new THREE.Group();
  phoneGroup.name = 'celular_hero';
  // Tucked cleanly at visible front edge of almohada_hero on top of mattress (y = 0.57)
  phoneGroup.position.set(-0.42, 0.57, -0.62);
  phoneGroup.rotation.set(0, 0.2, 0);

  const phoneBody = new THREE.Mesh(
    new RoundedBoxGeometry(0.24, 0.042, 0.44, 2, 0.015),
    new THREE.MeshStandardMaterial({ color: '#222836', roughness: 0.88, metalness: 0.0 })
  );
  phoneBody.castShadow = true;
  addSelectiveInkOutline(phoneBody, 1.05, 0x11131a);
  phoneGroup.add(phoneBody);

  const scrVideo = new THREE.Mesh(
    new THREE.PlaneGeometry(0.205, 0.39),
    new THREE.MeshBasicMaterial({ map: createPhoneScreenTexture('video') })
  );
  scrVideo.name = 'phone_screen_video';
  scrVideo.rotation.x = -Math.PI / 2;
  scrVideo.position.y = 0.023;
  phoneGroup.add(scrVideo);

  const scrOrange = new THREE.Mesh(
    new THREE.PlaneGeometry(0.205, 0.39),
    new THREE.MeshBasicMaterial({ map: createPhoneScreenTexture('orange') })
  );
  scrOrange.name = 'phone_screen_orange';
  scrOrange.rotation.x = -Math.PI / 2;
  scrOrange.position.y = 0.024;
  scrOrange.visible = false;
  phoneGroup.add(scrOrange);

  const scrWarn = new THREE.Mesh(
    new THREE.PlaneGeometry(0.205, 0.39),
    new THREE.MeshBasicMaterial({ map: createPhoneScreenTexture('warning') })
  );
  scrWarn.name = 'phone_screen_warning';
  scrWarn.rotation.x = -Math.PI / 2;
  scrWarn.position.y = 0.025;
  scrWarn.visible = false;
  phoneGroup.add(scrWarn);

  bedroom.add(phoneGroup);

  // --- THICK BLACK BENT CHARGING CABLE (`cable_cargador`) + EXPOSED COPPER & SPARKS ---
  // Clearly snakes from wall outlet -> across front-side of nightstand -> sharp acute bend at [1.05, 0.62, -0.35]!
  const cableGroup = new THREE.Group();
  cableGroup.name = 'cable_cargador';
  const cableMat = new THREE.MeshStandardMaterial({ color: '#1e232e', roughness: 0.85, metalness: 0.0 });
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.52, 0.56, -2.52),
    new THREE.Vector3(1.56, 0.52, -1.68),
    new THREE.Vector3(1.48, 0.72, -0.92),
    new THREE.Vector3(1.08, 0.64, -0.32), // Sharp exposed acute bend right in front!
    new THREE.Vector3(0.45, 0.60, -0.45),
    new THREE.Vector3(-0.34, 0.58, -0.60),
  ]);
  const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 36, 0.036, 10, false), cableMat);
  cableMesh.castShadow = true;
  addSelectiveInkOutline(cableMesh, 1.12, 0x11131a);
  cableGroup.add(cableMesh);

  // Dedicated HERO BENT CABLE & EXPOSED COPPER + SPARKS assembly right at [1.08, 0.64, -0.32] for s12 MACRO!
  const cableSparks = new THREE.Group();
  cableSparks.name = 'cable_sparks';
  cableSparks.position.set(1.08, 0.64, -0.32);
  cableSparks.visible = false;

  // Thick bent black cable sleeve ends forming an unmistakable sharp V-pinch
  const sleeveA = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.34, 12), cableMat);
  sleeveA.position.set(-0.14, 0.06, -0.02);
  sleeveA.rotation.z = 1.05;
  addSelectiveInkOutline(sleeveA, 1.08, 0x11131a);
  const sleeveB = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.34, 12), cableMat);
  sleeveB.position.set(0.14, 0.06, -0.02);
  sleeveB.rotation.z = -1.05;
  addSelectiveInkOutline(sleeveB, 1.08, 0x11131a);
  cableSparks.add(sleeveA, sleeveB);

  // Exposed frayed glowing copper wire filaments at the torn bend!
  const copperMat = new THREE.MeshStandardMaterial({
    color: '#e6843c',
    emissive: '#ff6a1a',
    emissiveIntensity: 0.65,
    roughness: 0.72,
    metalness: 0.0,
  });
  for (let i = 0; i < 6; i++) {
    const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.008, 0.22, 6), copperMat);
    const spread = (i - 2.5) * 0.28;
    strand.position.set(Math.sin(spread) * 0.05, 0.02 + (i % 2) * 0.02, 0.02 + (i % 3) * 0.01);
    strand.rotation.z = spread;
    cableSparks.add(strand);
  }

  // Dramatic bright yellow & cyan electric spark spikes bursting outward!
  const sparkMatY = new THREE.MeshBasicMaterial({ color: '#ffec4d', side: THREE.DoubleSide });
  const sparkMatC = new THREE.MeshBasicMaterial({ color: '#5ef2ff', side: THREE.DoubleSide });
  const sparkCore = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  sparkCore.position.set(0, 0.02, 0.05);
  cableSparks.add(sparkCore);

  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const spikeLen = 0.22 + (i % 3) * 0.1;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.028, spikeLen, 5), i % 2 === 0 ? sparkMatY : sparkMatC);
    spike.position.set(Math.cos(ang) * 0.19, 0.03 + Math.sin(ang) * 0.16, 0.05 + Math.sin(ang * 2) * 0.05);
    spike.rotation.z = ang - Math.PI / 2;
    cableSparks.add(spike);
  }
  cableGroup.add(cableSparks);
  bedroom.add(cableGroup);

  // Subtle ceiling haze (NO ugly gray plastic balls!)
  const roomHaze = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6, 4.6),
    new THREE.MeshBasicMaterial({ color: '#cfd6e3', transparent: true, opacity: 0.20, depthWrite: false, side: THREE.DoubleSide })
  );
  roomHaze.name = 'humo_cuarto';
  roomHaze.position.set(0, 3.85, -1.6);
  roomHaze.visible = false;
  bedroom.add(roomHaze);

  // --- EXPLOSION FEATHERS (`plumas_estallido`, s18) ---
  const feathersGroup = new THREE.Group();
  feathersGroup.name = 'plumas_estallido';
  feathersGroup.position.set(-0.68, 1.25, -0.95);
  feathersGroup.visible = false;
  const fMat = new THREE.MeshStandardMaterial({ color: '#fbfbf9', roughness: 0.92, metalness: 0.0, side: THREE.DoubleSide });
  const rngF = mulberry32(7731);
  for (let i = 0; i < 20; i++) {
    const ang = (i / 20) * Math.PI * 2;
    const dist = 0.45 + rngF() * 0.85;
    const feather = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.075), fMat);
    feather.position.set(Math.cos(ang) * dist, Math.sin(ang) * dist * 0.72 + 0.12, (rngF() - 0.5) * 0.55);
    feather.rotation.set(rngF() * 1.2, rngF() * 1.2, ang + 0.6);
    addSelectiveInkOutline(feather, 1.08, 0x11131a);
    feathersGroup.add(feather);
  }
  bedroom.add(feathersGroup);

  group.add(bedroom);

  // =========================================================================
  // ZONE 2: INTERIOR DEL CELULAR / CORTE TÉRMICO ([28, 0, -16])
  // (Kept crisp & intact — Li-ION 72°C -> 98°C!)
  // =========================================================================
  const thermalZone = new THREE.Group();
  thermalZone.name = 'zone_thermal_cutaway';
  thermalZone.position.set(28, 0, -16);

  const tFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(7.2, 7.6, 0.12, 32),
    getPaintedMaterial({ baseColor: '#cfd8ea', accentColor: '#b2c0d6', pattern: 'brush', seed: 9401, roughness: 0.92, metalness: 0.0, inkLines: false })
  );
  tFloor.position.set(0, -0.02, -0.8);
  tFloor.receiveShadow = true;
  thermalZone.add(tFloor);

  const tWall = new THREE.Mesh(
    new THREE.BoxGeometry(12.5, 6.2, 0.3),
    getPaintedMaterial({ baseColor: '#8fa8c8', accentColor: '#7691b5', pattern: 'brush', seed: 9402, roughness: 0.92, metalness: 0.0, inkLines: false })
  );
  tWall.position.set(0, 3.0, -3.4);
  tWall.receiveShadow = true;
  thermalZone.add(tWall);

  const pedestal = new THREE.Mesh(
    new RoundedBoxGeometry(3.8, 0.52, 1.85, 2, 0.06),
    getPaintedMaterial({ baseColor: '#d9e1ed', accentColor: '#b9c6db', pattern: 'brush', seed: 9405, roughness: 0.92, metalness: 0.0, inkLines: false })
  );
  pedestal.position.set(0, 0.26, -1.5);
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  addSelectiveInkOutline(pedestal, 1.015, 0x11131a);
  thermalZone.add(pedestal);

  const phoneModel = new THREE.Group();
  phoneModel.name = 'maqueta_celular';
  phoneModel.position.set(0, 1.62, -1.5);

  const shellMat = new THREE.MeshStandardMaterial({ color: '#39465e', roughness: 0.88, metalness: 0.0 });
  const shellBack = new THREE.Mesh(new RoundedBoxGeometry(3.35, 2.08, 0.42, 3, 0.14), shellMat);
  shellBack.name = 'shell_carcasa';
  shellBack.position.z = -0.18;
  shellBack.castShadow = true;
  shellBack.receiveShadow = true;
  addSelectiveInkOutline(shellBack, 1.022, 0x11131a);
  phoneModel.add(shellBack);

  const pcb = new THREE.Mesh(
    new RoundedBoxGeometry(3.02, 1.76, 0.08, 2, 0.04),
    new THREE.MeshStandardMaterial({ color: '#246e54', roughness: 0.9, metalness: 0.0 })
  );
  pcb.name = 'internal_pcb';
  pcb.position.z = 0.02;
  pcb.userData.isInternal = true;
  phoneModel.add(pcb);

  const chipMat = new THREE.MeshStandardMaterial({ color: '#2a303d', roughness: 0.9, metalness: 0.0 });
  for (const [cx, cy, cw, ch] of [
    [-1.12, 0.42, 0.48, 0.48],
    [-1.12, -0.36, 0.42, 0.56],
    [1.14, 0.36, 0.38, 0.62],
  ]) {
    const chip = new THREE.Mesh(new RoundedBoxGeometry(cw, ch, 0.09, 2, 0.02), chipMat);
    chip.position.set(cx, cy, 0.08);
    chip.userData.isInternal = true;
    phoneModel.add(chip);
  }
  thermalZone.add(phoneModel);

  const battery = new THREE.Group();
  battery.name = 'bateria_litio';
  battery.position.set(0, 1.62, -1.36);

  const batBox = new THREE.Mesh(
    new RoundedBoxGeometry(1.72, 1.24, 0.24, 3, 0.06),
    new THREE.MeshStandardMaterial({ map: createBatteryLabelTexture('normal'), roughness: 0.85, metalness: 0.0 })
  );
  batBox.name = 'internal_battery_core';
  batBox.userData.isInternal = true;
  batBox.castShadow = true;
  addSelectiveInkOutline(batBox, 1.032, 0x11131a);
  battery.add(batBox);

  const batHot = new THREE.Mesh(
    new RoundedBoxGeometry(1.74, 1.26, 0.25, 3, 0.06),
    new THREE.MeshStandardMaterial({
      map: createBatteryLabelTexture('hot'),
      emissive: '#ff4800',
      emissiveIntensity: 0.38,
      roughness: 0.85,
      metalness: 0.0,
    })
  );
  batHot.name = 'bateria_caliente';
  batHot.userData.isInternal = true;
  batHot.visible = false;
  battery.add(batHot);

  const batCracked = new THREE.Mesh(
    new RoundedBoxGeometry(1.76, 1.28, 0.26, 3, 0.06),
    new THREE.MeshStandardMaterial({
      map: createBatteryLabelTexture('cracked'),
      emissive: '#a81212',
      emissiveIntensity: 0.32,
      roughness: 0.88,
      metalness: 0.0,
    })
  );
  batCracked.name = 'bateria_grietas';
  batCracked.userData.isInternal = true;
  batCracked.visible = false;
  battery.add(batCracked);

  for (const tx of [-0.42, 0.42]) {
    const tab = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.16, 0.14),
      new THREE.MeshStandardMaterial({ color: '#e6b84c', roughness: 0.85, metalness: 0.0 })
    );
    tab.position.set(tx, 0.68, 0);
    tab.userData.isInternal = true;
    battery.add(tab);
  }
  thermalZone.add(battery);

  const heatYellow = new THREE.Group();
  heatYellow.name = 'calor_ondas_amarillas';
  heatYellow.position.set(0, 2.38, -1.25);
  heatYellow.visible = false;
  for (const hx of [-0.58, 0.0, 0.58]) {
    const arr = buildFlowArrow({ color: '#ffd84a', emissive: '#ffaa00', length: 0.78, radius: 0.048 });
    arr.position.set(hx, 0, 0);
    heatYellow.add(arr);
  }
  thermalZone.add(heatYellow);

  const coolArrows = new THREE.Group();
  coolArrows.name = 'aire_frio_flechas';
  coolArrows.position.set(0, 1.68, -1.1);
  coolArrows.visible = false;
  for (const [ax, ay] of [[-1.35, 0.52], [-0.45, 0.88], [0.55, 0.88], [1.35, 0.48], [0.0, -0.82]]) {
    const arr = buildFlowArrow({ color: '#47e4ff', emissive: '#17b2ff', length: 0.82, radius: 0.046 });
    arr.position.set(ax, ay, 0.25);
    arr.rotation.z = -Math.PI * 0.45;
    coolArrows.add(arr);
  }
  thermalZone.add(coolArrows);

  const foamMat = new THREE.MeshStandardMaterial({ color: '#f7f5ee', roughness: 0.94, metalness: 0.0 });
  const foamLayers = new THREE.Group();
  foamLayers.name = 'espuma_almohada_capas';
  foamLayers.position.set(0, 2.95, -1.45);
  foamLayers.visible = false;
  const fBlock1 = new THREE.Mesh(new RoundedBoxGeometry(4.35, 0.68, 1.62, 3, 0.14), foamMat);
  addSelectiveInkOutline(fBlock1, 1.018, 0x11131a);
  const fSideL = new THREE.Mesh(new RoundedBoxGeometry(0.68, 2.55, 1.56, 3, 0.12), foamMat);
  fSideL.position.set(-2.02, -1.25, 0);
  addSelectiveInkOutline(fSideL, 1.022, 0x11131a);
  const fSideR = new THREE.Mesh(new RoundedBoxGeometry(0.68, 2.55, 1.56, 3, 0.12), foamMat);
  fSideR.position.set(2.02, -1.25, 0);
  addSelectiveInkOutline(fSideR, 1.022, 0x11131a);
  foamLayers.add(fBlock1, fSideL, fSideR);
  thermalZone.add(foamLayers);

  const blanketCap = new THREE.Mesh(
    new RoundedBoxGeometry(4.95, 0.48, 1.85, 3, 0.12),
    getPaintedMaterial({ baseColor: '#69a0de', accentColor: '#4c80bd', pattern: 'brush', seed: 9420, roughness: 0.92, metalness: 0.0, inkLines: false })
  );
  blanketCap.name = 'cobija_termica_capas';
  blanketCap.position.set(0, 3.55, -1.42);
  blanketCap.visible = false;
  addSelectiveInkOutline(blanketCap, 1.016, 0x11131a);
  thermalZone.add(blanketCap);

  const trappedRed = new THREE.Group();
  trappedRed.name = 'flechas_calor_rojas';
  trappedRed.position.set(0, 1.72, -1.06);
  trappedRed.visible = false;
  for (const [rx, ry, rzRot] of [
    [-1.12, 0.42, -0.55],
    [-0.45, 0.65, 2.75],
    [0.45, 0.68, -2.65],
    [1.15, 0.35, 0.65],
    [-0.95, -0.52, -2.2],
    [0.95, -0.45, 2.1],
  ]) {
    const arr = buildFlowArrow({ color: '#ff3428', emissive: '#ff1e12', length: 0.68, radius: 0.044 });
    arr.position.set(rx, ry, 0.25);
    arr.rotation.z = rzRot;
    trappedRed.add(arr);
  }
  thermalZone.add(trappedRed);

  const batSteam = new THREE.Group();
  batSteam.name = 'humo_bateria';
  batSteam.position.set(0, 2.25, -1.25);
  batSteam.visible = false;
  const jetMat = new THREE.MeshStandardMaterial({ color: '#eef3fa', roughness: 0.94, metalness: 0.0, transparent: true, opacity: 0.88 });
  for (const [jx, jy, rotZ] of [[-0.75, 0.22, 0.65], [0, 0.48, 0], [0.75, 0.22, -0.65]]) {
    const jet = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.95, 10), jetMat);
    jet.position.set(jx, jy, 0.12);
    jet.rotation.z = rotZ;
    addSelectiveInkOutline(jet, 1.05, 0x11131a);
    batSteam.add(jet);
  }
  thermalZone.add(batSteam);

  const batExplosion = buildCartoonFlameCluster(1.95);
  batExplosion.name = 'explosion_bateria';
  batExplosion.position.set(0, 1.72, -1.0);
  batExplosion.visible = false;
  thermalZone.add(batExplosion);

  group.add(thermalZone);

  // =========================================================================
  // ZONE 3: SUNNY MORNING NEIGHBORHOOD ([-26, 0, -18])
  // =========================================================================
  const sunnyZone = new THREE.Group();
  sunnyZone.name = 'zone_sunny_exterior';
  sunnyZone.position.set(-26, 0, -18);

  const skyDomePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 18),
    new THREE.MeshBasicMaterial({ map: createMorningSkyTexture() })
  );
  skyDomePanel.position.set(0, 8.2, -10.5);
  sunnyZone.add(skyDomePanel);

  const pathMat = getPaintedMaterial({
    baseColor: '#b9c2cf',
    accentColor: '#98a5b8',
    pattern: 'brush',
    repeat: [6, 1],
    seed: 9102,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
    grimeBottom: false,
  });
  const sidewalk = new THREE.Mesh(new THREE.PlaneGeometry(28, 3.0), pathMat);
  sidewalk.rotation.x = -Math.PI / 2;
  sidewalk.position.set(0, 0.02, 2.2);
  sunnyZone.add(sidewalk);

  const h1 = buildNeighborhoodHouse({ wallColor: '#f5ead6', roofColor: '#c95c3c', seed: 9601 });
  h1.position.set(-5.8, 0, -3.6);
  const h2 = buildNeighborhoodHouse({ wallColor: '#dde8f5', roofColor: '#4c6d9c', seed: 9602 });
  h2.position.set(0.6, 0, -4.4);
  const h3 = buildNeighborhoodHouse({ wallColor: '#f2e4da', roofColor: '#8c5347', seed: 9603 });
  h3.position.set(6.8, 0, -3.4);
  sunnyZone.add(h1, h2, h3);

  for (const [tx, tz, th, tc] of [
    [-9.5, -1.2, 4.2, '#4d9658'],
    [-2.8, -0.6, 3.4, '#62a85b'],
    [4.0, -0.9, 3.9, '#468a51'],
    [10.2, -1.8, 4.5, '#599e57'],
  ]) {
    const tr = buildMatteTree(th, tc, 9700 + Math.abs(Math.round(tx * 10)));
    tr.position.set(tx, 0, tz);
    sunnyZone.add(tr);
  }

  const fenceMat = new THREE.MeshStandardMaterial({ color: '#f5f8fc', roughness: 0.92, metalness: 0.0 });
  for (let i = -8; i <= 8; i++) {
    const picket = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.08), fenceMat);
    picket.position.set(i * 0.52, 0.36, 0.25);
    sunnyZone.add(picket);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.08, 0.09), fenceMat);
  rail.position.set(0, 0.52, 0.23);
  sunnyZone.add(rail);

  group.add(sunnyZone);

  return group;
}
