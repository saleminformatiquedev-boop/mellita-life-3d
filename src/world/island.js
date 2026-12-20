import * as THREE from 'three';
import realMap from '../data/mellita-real-map.json';
import { ESTABLISHMENTS } from '../data/establishments.js';

const CENTER_LAT = realMap.centerLat;
const CENTER_LON = realMap.centerLon;
const M_PER_DEG_LAT = 111320;
const M_PER_DEG_LON = 111320 * Math.cos((CENTER_LAT * Math.PI) / 180);

export function worldToGps(x, z) {
  const lat = CENTER_LAT - z / M_PER_DEG_LAT;
  const lon = CENTER_LON + x / M_PER_DEG_LON;
  return { lat, lon };
}

function latLonToTile(lat, lon, zoom) {
  const n = 2 ** zoom;
  const x = Math.floor(((lon + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { x, y };
}

function tileToLatLon(tx, ty, zoom) {
  const n = 2 ** zoom;
  const lon = (tx / n) * 360 - 180;
  const latRad = Math.atan(Math.sinh(Math.PI * (1 - (2 * ty) / n)));
  const lat = (latRad * 180) / Math.PI;
  return { lat, lon };
}

function createSignSprite(text, bgColor = 'rgba(7, 91, 103, 0.92)', textColor = '#F8F6EF', compact = false) {
  const canvas = document.createElement('canvas');
  canvas.width = compact ? 256 : 420;
  canvas.height = compact ? 54 : 76;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(4, 4, canvas.width - 8, canvas.height - 8, compact ? 10 : 14);
  ctx.fill();
  ctx.strokeStyle = '#E7D6B5';
  ctx.lineWidth = compact ? 2 : 3;
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = compact ? 'bold 14px sans-serif' : 'bold 21px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, compact ? 28 : 42), canvas.width / 2, canvas.height / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(compact ? 6.8 : 9.5, compact ? 1.35 : 1.7, 1);
  return sprite;
}

export function buildKerkennahIsland(scene) {
  const obstacles = [];
  const animated = {
    boats: [],
    seaMesh: null,
    setMapStyle: null
  };

  // Shared materials (ultra-low RAM)
  const matWhiteWall = new THREE.MeshStandardMaterial({ color: 0xf8f6ef, roughness: 0.85 });
  const matCreamWall = new THREE.MeshStandardMaterial({ color: 0xefe3cb, roughness: 0.88 });
  const matTurquoise = new THREE.MeshStandardMaterial({ color: 0x20a6a0, roughness: 0.55 });
  const matDeepBlue = new THREE.MeshStandardMaterial({ color: 0x075b67, roughness: 0.55 });
  const matHealthRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
  const matHealthGreen = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
  const matPostYellow = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
  const matTerracotta = new THREE.MeshStandardMaterial({ color: 0xd97757, roughness: 0.7 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });

  // 1. REAL SATELLITE / MAP GROUND PLANE (5x5 tiles at Zoom 17 = ~1250m x 1250m of REAL Mellita!)
  const ZOOM = 17;
  const GRID = 5;
  const HALF = Math.floor(GRID / 2);
  const centerTile = latLonToTile(CENTER_LAT, CENTER_LON, ZOOM);

  const topLeft = tileToLatLon(centerTile.x - HALF, centerTile.y - HALF, ZOOM);
  const bottomRight = tileToLatLon(centerTile.x + HALF + 1, centerTile.y + HALF + 1, ZOOM);

  const minX = (topLeft.lon - CENTER_LON) * M_PER_DEG_LON;
  const maxX = (bottomRight.lon - CENTER_LON) * M_PER_DEG_LON;
  const minZ = -(topLeft.lat - CENTER_LAT) * M_PER_DEG_LAT;
  const maxZ = -(bottomRight.lat - CENTER_LAT) * M_PER_DEG_LAT;

  const groundW = maxX - minX;
  const groundD = maxZ - minZ;
  const groundCenterX = (minX + maxX) / 2;
  const groundCenterZ = (minZ + maxZ) / 2;

  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = GRID * 256;
  mapCanvas.height = GRID * 256;
  const mapCtx = mapCanvas.getContext('2d');
  mapCtx.fillStyle = '#e7d6b5';
  mapCtx.fillRect(0, 0, mapCanvas.width, mapCanvas.height);

  const mapTexture = new THREE.CanvasTexture(mapCanvas);
  mapTexture.colorSpace = THREE.SRGBColorSpace;
  mapTexture.anisotropy = 4;

  const groundGeo = new THREE.PlaneGeometry(groundW, groundD);
  groundGeo.rotateX(-Math.PI / 2);
  const groundMat = new THREE.MeshStandardMaterial({
    map: mapTexture,
    roughness: 0.95,
    metalness: 0.0
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.set(groundCenterX, 0, groundCenterZ);
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  function loadMapTiles(mode = 'satellite') {
    for (let dy = -HALF; dy <= HALF; dy++) {
      for (let dx = -HALF; dx <= HALF; dx++) {
        const tx = centerTile.x + dx;
        const ty = centerTile.y + dy;
        const url =
          mode === 'satellite'
            ? `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${ZOOM}/${ty}/${tx}`
            : `https://tile.openstreetmap.org/${ZOOM}/${tx}/${ty}.png`;

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          mapCtx.drawImage(img, (dx + HALF) * 256, (dy + HALF) * 256, 256, 256);
          mapTexture.needsUpdate = true;
        };
        img.src = url;
      }
    }
  }

  loadMapTiles('satellite');
  animated.setMapStyle = loadMapTiles;

  // Surrounding turquoise sea horizon beyond the satellite map
  const seaGeo = new THREE.PlaneGeometry(3600, 3600);
  seaGeo.rotateX(-Math.PI / 2);
  const seaMesh = new THREE.Mesh(
    seaGeo,
    new THREE.MeshStandardMaterial({ color: 0x17989b, roughness: 0.35 })
  );
  seaMesh.position.y = -0.35;
  scene.add(seaMesh);

  // 2. ALL 1,050 REAL MELLITA BUILDINGS FROM OPENSTREETMAP — Rendered in ONLY 2 InstancedMeshes!
  const realBuildings = realMap.buildings || [];
  const bCount = realBuildings.length;
  const bWallInst = new THREE.InstancedMesh(new THREE.BoxGeometry(8.5, 4.2, 7.2), matWhiteWall, bCount);
  const bRoofInst = new THREE.InstancedMesh(new THREE.BoxGeometry(8.8, 0.35, 7.5), matCreamWall, bCount);
  bWallInst.castShadow = false;
  bWallInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  realBuildings.forEach((b, i) => {
    const hScale = 0.85 + (i % 4) * 0.12;
    const rotY = ((i * 37) % 100) * 0.015;
    dummy.position.set(b.x, 2.1 * hScale, b.z);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(1, hScale, 1);
    dummy.updateMatrix();
    bWallInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(b.x, 4.2 * hScale + 0.16, b.z);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bRoofInst.setMatrixAt(i, dummy.matrix);
  });
  scene.add(bWallInst, bRoofInst);

  // 3. DETAILED 3D LANDMARKS AT THEIR EXACT REAL GPS POSITIONS IN MELLITA
  function addLandmark({ x, z, w, h, d, wallMat = matWhiteWall, accentMat = matTurquoise, label }) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.5, d + 0.25), accentMat);
    band.position.y = h - 0.25;
    group.add(band);

    const sign = createSignSprite(label);
    sign.position.set(0, h + 3.2, 0);
    group.add(sign);

    group.position.set(x, 0.05, z);
    scene.add(group);
    obstacles.push({ x, z, radius: Math.max(w, d) * 0.52 });
    return group;
  }

  // École Primaire de Mellita (REAL OSM coords: -299.4, 32.9)
  const school = addLandmark({
    x: -299.4,
    z: 32.9,
    w: 18,
    h: 5.5,
    d: 10,
    wallMat: matCreamWall,
    accentMat: matDeepBlue,
    label: 'École de Mellita — Kerkennah, Sfax'
  });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 9, 6), matWhiteWall);
  pole.position.set(-7, 4.5, 7);
  school.add(pole);
  const flag = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 0.1), matHealthRed);
  flag.position.set(-5.7, 8.2, 7);
  school.add(flag);

  // Hôpital / Dispensaire de Mellita (REAL OSM coords: -287.4, -44.0)
  const hospital = addLandmark({
    x: -287.4,
    z: -44.0,
    w: 15,
    h: 5.5,
    d: 10,
    wallMat: matWhiteWall,
    accentMat: matHealthGreen,
    label: 'Hôpital / Dispensaire de Mellita'
  });
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.6, 0.25), matHealthRed);
  crossV.position.set(0, 4.0, 5.1);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 0.25), matHealthRed);
  crossH.position.set(0, 4.0, 5.1);
  hospital.add(crossV, crossH);

  // Ambulance parked outside real Hospital
  const amb = new THREE.Group();
  const ambBody = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.9, 2.0), matWhiteWall);
  ambBody.position.y = 1.25;
  amb.add(ambBody);
  const ambStripe = new THREE.Mesh(new THREE.BoxGeometry(4.26, 0.35, 2.04), matHealthRed);
  ambStripe.position.y = 1.1;
  amb.add(ambStripe);
  for (const [wx, wz] of [[-1.3, 1.0], [1.3, 1.0], [-1.3, -1.0], [1.3, -1.0]]) {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.25, 10), matDark);
    wh.rotation.x = Math.PI / 2;
    wh.position.set(wx, 0.38, wz);
    amb.add(wh);
  }
  amb.position.set(-277, 0.05, -39);
  scene.add(amb);

  // Mosquée de Mellita (REAL OSM coords: -214.5, -263.3)
  const mosque = addLandmark({
    x: -214.5,
    z: -263.3,
    w: 15,
    h: 6,
    d: 12,
    wallMat: matWhiteWall,
    accentMat: matDeepBlue,
    label: 'Mosquée de Mellita'
  });
  const minaret = new THREE.Mesh(new THREE.BoxGeometry(3.2, 16, 3.2), matWhiteWall);
  minaret.position.set(6, 8, 4);
  mosque.add(minaret);
  const minTop = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.0, 4), matTurquoise);
  minTop.position.set(6, 17.5, 4);
  minTop.rotation.y = Math.PI / 4;
  mosque.add(minTop);

  // Bureau de Poste de Mellita 3015 (REAL OSM coords: 137.1, -10.3)
  addLandmark({
    x: 137.1,
    z: -10.3,
    w: 12,
    h: 5,
    d: 9,
    wallMat: matWhiteWall,
    accentMat: matPostYellow,
    label: 'La Poste de Mellita (3015)'
  });

  // 3 REAL ÉPICERIES / COMMERCES DE MELLITA (at their REAL OSM coords!)
  addLandmark({
    x: -143.1,
    z: -11.7,
    w: 11,
    h: 4.8,
    d: 8.5,
    wallMat: matCreamWall,
    accentMat: matTerracotta,
    label: 'Épicerie & Commerce du Centre'
  });

  addLandmark({
    x: 217.8,
    z: 140.5,
    w: 13,
    h: 5.0,
    d: 9.5,
    wallMat: matWhiteWall,
    accentMat: matGold,
    label: 'Épicerie Magasin Le Bon Prix'
  });

  addLandmark({
    x: 42.2,
    z: -56.6,
    w: 11,
    h: 4.8,
    d: 8.5,
    wallMat: matWhiteWall,
    accentMat: matTurquoise,
    label: 'Épicerie & Café Salah — Mellita'
  });

  // 4. ALL 50 ESTABLISHMENTS — Rendered with ultra-low memory InstancedMesh + glowing storefront beacons!
  const estCount = ESTABLISHMENTS.length;
  const estBodyInst = new THREE.InstancedMesh(new THREE.BoxGeometry(10.5, 4.6, 8.5), matWhiteWall, estCount);
  const estBandInst = new THREE.InstancedMesh(new THREE.BoxGeometry(10.8, 0.55, 8.8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }), estCount);
  const estBeaconInst = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(0.95),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x20a6a0, emissiveIntensity: 0.45 }),
    estCount
  );

  const tmpColor = new THREE.Color();
  ESTABLISHMENTS.forEach((est, i) => {
    dummy.position.set(est.x, 2.3, est.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    estBodyInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(est.x, 4.45, est.z);
    dummy.updateMatrix();
    estBandInst.setMatrixAt(i, dummy.matrix);
    tmpColor.setHex(est.color || 0x20a6a0);
    estBandInst.setColorAt(i, tmpColor);

    // Beacon floating in front of each establishment entrance
    dummy.position.set(est.x, 6.2, est.z + 4.8);
    dummy.updateMatrix();
    estBeaconInst.setMatrixAt(i, dummy.matrix);
    estBeaconInst.setColorAt(i, tmpColor);

    // Lightweight 3D poster ("affiche") on EVERY establishment
    const poster = createSignSprite(`${est.name}`, 'rgba(7, 91, 103, 0.9)', '#F8F6EF', true);
    poster.position.set(est.x, 7.6, est.z + 2.4);
    scene.add(poster);
  });
  estBandInst.instanceColor.needsUpdate = true;
  estBeaconInst.instanceColor.needsUpdate = true;
  scene.add(estBodyInst, estBandInst, estBeaconInst);

  return {
    obstacles,
    animated,
    mapBounds: { minX, maxX, minZ, maxZ }
  };
}
