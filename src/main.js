import * as THREE from 'three';
import './style.css';
import { DEFAULT_NPCS, INITIAL_BALANCE } from './data/npcs.js';
import { ESTABLISHMENTS } from './data/establishments.js';
import { buildKerkennahIsland, worldToGps } from './world/island.js';
import { animateCharacterWalk, createCharacter } from './world/characters.js';
import { createHud } from './ui/hud.js';

const STORAGE_KEY = 'mellita_life_economy_v2';

function createDefaultStateData() {
  const npcBalances = {};
  const npcProfiles = {};
  for (const npc of DEFAULT_NPCS) {
    npcBalances[npc.id] = INITIAL_BALANCE;
    npcProfiles[npc.id] = {
      name: npc.name,
      role: npc.role,
      status: npc.status,
      greeting: npc.greeting,
      offers: npc.offers.map((o) => ({ ...o }))
    };
  }
  return {
    playerBalance: INITIAL_BALANCE,
    npcBalances,
    npcProfiles,
    inventory: [],
    history: []
  };
}

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStateData();
    const parsed = JSON.parse(raw);
    const def = createDefaultStateData();
    return {
      playerBalance: typeof parsed.playerBalance === 'number' ? parsed.playerBalance : def.playerBalance,
      npcBalances: { ...def.npcBalances, ...(parsed.npcBalances || {}) },
      npcProfiles: { ...def.npcProfiles, ...(parsed.npcProfiles || {}) },
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch {
    return createDefaultStateData();
  }
}

function saveData(state) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      playerBalance: state.playerBalance,
      npcBalances: state.npcBalances,
      npcProfiles: state.npcProfiles,
      inventory: state.inventory,
      history: state.history.slice(0, 30)
    })
  );
}

const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87d7e8);
scene.fog = new THREE.FogExp2(0x87d7e8, 0.0014);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 1400);

const hemiLight = new THREE.HemisphereLight(0xf8f6ef, 0x20a6a0, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff5dc, 1.35);
sunLight.position.set(42, 55, 28);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -70;
sunLight.shadow.camera.right = 70;
sunLight.shadow.camera.top = 70;
sunLight.shadow.camera.bottom = -70;
scene.add(sunLight);

const { obstacles, animated, mapBounds } = buildKerkennahIsland(scene);

// Player spawns in Mellita Center near Peintre & Épicerie du Centre
const player = createCharacter({
  shirtColor: 0xef4444,
  pantsColor: 0x1d4ed8,
  hatColor: 0xe7d6b5,
  isPlayer: true
});
player.group.position.set(-143.1, 0.1, 8.0);
player.group.rotation.y = Math.PI;
scene.add(player.group);

// Spawn the 5 Characters (Peintre, Marin, Médecin, 2 Profs de l'école)
const npcInstances = DEFAULT_NPCS.map((npc) => {
  const char = createCharacter({
    shirtColor: npc.shirtColor,
    pantsColor: npc.pantsColor,
    hatColor: npc.hatColor,
    label: npc.name
  });
  char.group.position.set(npc.position.x, 0.1, npc.position.z);
  scene.add(char.group);
  obstacles.push({ x: npc.position.x, z: npc.position.z, radius: 0.75 });
  return { data: npc, ...char };
});

const saved = loadSavedData();
const state = {
  started: false,
  sunset: false,
  playerBalance: saved.playerBalance,
  npcBalances: saved.npcBalances,
  npcProfiles: saved.npcProfiles,
  inventory: saved.inventory,
  history: saved.history,
  nearNpc: null,
  nearEst: null
};

const actions = {
  transferMoney(npcId, amount, reason = 'Transfert') {
    const cleanAmt = Math.floor(Number(amount));
    if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) {
      hud.showToast('Montant invalide.');
      return false;
    }
    if (cleanAmt > state.playerBalance) {
      hud.showToast(`Solde insuffisant (${state.playerBalance.toLocaleString('fr-FR')} $).`);
      return false;
    }
    const npc = DEFAULT_NPCS.find((n) => n.id === npcId);
    if (!npc) return false;

    state.playerBalance -= cleanAmt;
    state.npcBalances[npcId] = (state.npcBalances[npcId] ?? INITIAL_BALANCE) + cleanAmt;
    state.history.unshift(`-${cleanAmt.toLocaleString('fr-FR')} $ → ${npc.name} (${reason})`);
    saveData(state);
    hud.updateEconomyUI(state);
    hud.showToast(`Envoyé ${cleanAmt.toLocaleString('fr-FR')} $ à ${npc.name} !`);
    return true;
  },
  buyItem(npcId, itemName, price) {
    const ok = actions.transferMoney(npcId, price, `Achat: ${itemName}`);
    if (ok) {
      state.inventory.push(itemName);
      saveData(state);
      hud.updateEconomyUI(state);
      hud.showToast(`Acheté : ${itemName} (-${price} $)`);
    }
    return ok;
  },
  buyFromEstablishment(est, prod) {
    if (prod.price > state.playerBalance) {
      hud.showToast(`Solde insuffisant (${state.playerBalance.toLocaleString('fr-FR')} $).`);
      return false;
    }
    state.playerBalance -= prod.price;
    state.inventory.push(prod.name);
    state.history.unshift(`-${prod.price} $ → ${est.name} (${prod.name})`);
    saveData(state);
    hud.updateEconomyUI(state);
    hud.showToast(`Acheté à ${est.name} : ${prod.name} (-${prod.price} $)`);
    return true;
  }
};

function triggerNpcInteraction() {
  if (!state.nearNpc) return;
  const npcObj = state.nearNpc;
  const dx = player.group.position.x - npcObj.group.position.x;
  const dz = player.group.position.z - npcObj.group.position.z;
  npcObj.group.rotation.y = Math.atan2(dx, dz);
  hud.openDialogue(npcObj.data, state, actions);
}

function triggerEstInteraction() {
  if (!state.nearEst) return;
  hud.openShop(state.nearEst, actions.buyFromEstablishment);
}

const hud = createHud({
  npcs: DEFAULT_NPCS,
  onTransfer: (npcId, amt) => actions.transferMoney(npcId, amt, 'Don direct'),
  onResetWallet: () => {
    const fresh = createDefaultStateData();
    state.playerBalance = fresh.playerBalance;
    state.npcBalances = fresh.npcBalances;
    state.npcProfiles = fresh.npcProfiles;
    state.inventory = [];
    state.history = [];
    saveData(state);
    hud.updateEconomyUI(state);
    hud.showToast('Soldes et profils réinitialisés à 10 000 $ !');
  },
  onAdminUpdateProfile: (npcId, patch) => {
    const profile = state.npcProfiles[npcId];
    if (!profile) return;
    profile.status = patch.status;
    if (patch.greeting) profile.greeting = patch.greeting;
    saveData(state);
    hud.updateEconomyUI(state);
    hud.showToast(`Profil de ${profile.name} mis à jour !`);
  },
  onAdminAddOffer: (npcId, name, price) => {
    const profile = state.npcProfiles[npcId];
    if (!profile) return;
    profile.offers.push({ id: `o-${Date.now()}`, name, price: Math.floor(price) });
    saveData(state);
    hud.updateEconomyUI(state);
    hud.showToast(`Service ajouté pour ${profile.name} : ${name} (${price} $)`);
  },
  onAdminDeleteOffer: (npcId, offerId) => {
    const profile = state.npcProfiles[npcId];
    if (!profile) return;
    profile.offers = profile.offers.filter((o) => o.id !== offerId);
    saveData(state);
    hud.updateEconomyUI(state);
    hud.showToast('Service supprimé.');
  },
  onAdminNpcTransfer: (fromId, toId, amount) => {
    const cleanAmt = Math.floor(Number(amount));
    if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) {
      hud.showToast('Montant invalide.');
      return;
    }
    const senderBalance = state.npcBalances[fromId] ?? INITIAL_BALANCE;
    if (cleanAmt > senderBalance) {
      hud.showToast('Solde insuffisant sur ce personnage.');
      return;
    }
    const fromNpc = DEFAULT_NPCS.find((n) => n.id === fromId);
    state.npcBalances[fromId] = senderBalance - cleanAmt;
    if (toId === '__PLAYER__') {
      state.playerBalance += cleanAmt;
      state.history.unshift(`+${cleanAmt.toLocaleString('fr-FR')} $ ← ${fromNpc?.name} (Admin)`);
      hud.showToast(`${fromNpc?.name} t’a envoyé ${cleanAmt.toLocaleString('fr-FR')} $ !`);
    } else {
      const toNpc = DEFAULT_NPCS.find((n) => n.id === toId);
      state.npcBalances[toId] = (state.npcBalances[toId] ?? INITIAL_BALANCE) + cleanAmt;
      state.history.unshift(`${fromNpc?.name} → ${toNpc?.name} : ${cleanAmt.toLocaleString('fr-FR')} $`);
      hud.showToast(`${fromNpc?.name} a envoyé ${cleanAmt.toLocaleString('fr-FR')} $ à ${toNpc?.name}`);
    }
    saveData(state);
    hud.updateEconomyUI(state);
  },
  onTriggerNpc: triggerNpcInteraction,
  onTriggerEst: triggerEstInteraction
});

hud.updateEconomyUI(state);

function renderEstablishmentDirectory(filter = '') {
  const q = filter.trim().toLowerCase();
  hud.teleportContainer.innerHTML = '';
  const list = ESTABLISHMENTS.filter(
    (e) =>
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
  );
  for (const est of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tp-btn';
    btn.textContent = `${est.name} (${est.category})`;
    btn.addEventListener('click', () => {
      player.group.position.set(est.x, 0.1, est.z + 9.5);
      hud.showToast(`Devant : ${est.name}`);
    });
    hud.teleportContainer.appendChild(btn);
  }
}

renderEstablishmentDirectory();
hud.estSearchInput.addEventListener('input', (e) => {
  renderEstablishmentDirectory(e.target.value);
});

let mapMode = 'satellite';
hud.mapStyleBtn.addEventListener('click', () => {
  mapMode = mapMode === 'satellite' ? 'osm' : 'satellite';
  if (animated.setMapStyle) animated.setMapStyle(mapMode);
  hud.showToast(mapMode === 'satellite' ? 'Vue Satellite réelle activée' : 'Vue Plan OpenStreetMap activée');
});

hud.startBtn.addEventListener('click', () => {
  state.started = true;
  hud.startOverlay.classList.add('hidden');
  hud.hudEl.classList.remove('hidden');
  hud.showToast('Bienvenue à Mellita ! Approche-toi d’un établissement (F) ou d’une personne (E).');
});

hud.timeToggleBtn.addEventListener('click', () => {
  state.sunset = !state.sunset;
  if (state.sunset) {
    scene.background.setHex(0xe8956b);
    scene.fog.color.setHex(0xe8956b);
    sunLight.color.setHex(0xff9e5e);
    sunLight.intensity = 1.25;
    sunLight.position.set(-55, 18, -25);
    hemiLight.intensity = 0.6;
  } else {
    scene.background.setHex(0x87d7e8);
    scene.fog.color.setHex(0x87d7e8);
    sunLight.color.setHex(0xfff5dc);
    sunLight.intensity = 1.35;
    sunLight.position.set(42, 55, 28);
    hemiLight.intensity = 0.85;
  }
});

const keys = {};
let cameraYaw = Math.PI;
let isDragging = false;
let lastMouseX = 0;

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (state.started && !hud.isUiBlocking()) {
    if (e.code === 'KeyE' || e.code === 'Space') {
      if (state.nearNpc) triggerNpcInteraction();
      else if (state.nearEst) triggerEstInteraction();
    }
    if (e.code === 'KeyF' && state.nearEst) {
      triggerEstInteraction();
    }
  }
  if (e.code === 'Escape' && hud.isUiBlocking()) {
    hud.closeDialogue();
    hud.closeShop();
    hud.closeAdmin();
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

canvas.addEventListener('pointerdown', (e) => {
  isDragging = true;
  lastMouseX = e.clientX;
});
window.addEventListener('pointermove', (e) => {
  if (!isDragging || !state.started || hud.isUiBlocking()) return;
  const dx = e.clientX - lastMouseX;
  lastMouseX = e.clientX;
  cameraYaw -= dx * 0.006;
});
window.addEventListener('pointerup', () => {
  isDragging = false;
});

hud.mobileInteractBtn.addEventListener('click', () => {
  if (state.started && !hud.isUiBlocking()) {
    if (state.nearNpc) triggerNpcInteraction();
    else if (state.nearEst) triggerEstInteraction();
  }
});

function isWalkable(nx, nz) {
  if (
    nx < mapBounds.minX + 15 ||
    nx > mapBounds.maxX - 15 ||
    nz < mapBounds.minZ + 15 ||
    nz > mapBounds.maxZ - 15
  ) {
    return false;
  }
  for (const obs of obstacles) {
    if (Math.hypot(nx - obs.x, nz - obs.z) < obs.radius + 0.55) {
      return false;
    }
  }
  return true;
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  for (const npc of npcInstances) {
    npc.limbs.rightArm.rotation.z = Math.sin(elapsed * 2.2 + npc.data.position.x) * 0.12;
    if (npc.markerMesh) {
      npc.markerMesh.visible = true;
      npc.markerMesh.rotation.y = elapsed * 2;
      npc.markerMesh.position.y = 3.9 + Math.sin(elapsed * 3) * 0.16;
    }
  }

  let moving = false;
  if (state.started && !hud.isUiBlocking()) {
    if (keys.KeyQ) cameraYaw += 1.9 * dt;
    if (keys.KeyR) cameraYaw -= 1.9 * dt;

    let forward = 0;
    let strafe = 0;
    if (keys.KeyW || keys.ArrowUp) forward += 1;
    if (keys.KeyS || keys.ArrowDown) forward -= 1;
    if (keys.KeyA || keys.ArrowLeft) strafe -= 1;
    if (keys.KeyD || keys.ArrowRight) strafe += 1;

    forward -= hud.joystickVec.y;
    strafe += hud.joystickVec.x;

    const len = Math.hypot(forward, strafe);
    if (len > 0.08) {
      moving = true;
      const runMult = keys.ShiftLeft || keys.ShiftRight ? 2.2 : 1.0;
      const speed = 16.0 * runMult * Math.min(len, 1);
      const nf = forward / len;
      const ns = strafe / len;

      const sinY = Math.sin(cameraYaw);
      const cosY = Math.cos(cameraYaw);
      const moveX = (sinY * nf + cosY * ns) * speed * dt;
      const moveZ = (cosY * nf - sinY * ns) * speed * dt;

      const nextX = player.group.position.x + moveX;
      const nextZ = player.group.position.z + moveZ;

      if (isWalkable(nextX, player.group.position.z)) player.group.position.x = nextX;
      if (isWalkable(player.group.position.x, nextZ)) player.group.position.z = nextZ;

      const targetRot = Math.atan2(moveX, moveZ);
      let diff = targetRot - player.group.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      player.group.rotation.y += diff * Math.min(1, dt * 12);
    }

    // Independent proximity detection for BOTH nearest person AND nearest establishment
    let nearNpc = null;
    let bestNpcDist = 6.0;
    for (const npc of npcInstances) {
      const d = Math.hypot(
        player.group.position.x - npc.group.position.x,
        player.group.position.z - npc.group.position.z
      );
      if (d < bestNpcDist) {
        bestNpcDist = d;
        nearNpc = npc;
      }
    }

    let nearEst = null;
    let bestEstDist = 14.5;
    for (const est of ESTABLISHMENTS) {
      const d = Math.hypot(player.group.position.x - est.x, player.group.position.z - est.z);
      if (d < bestEstDist) {
        bestEstDist = d;
        nearEst = est;
      }
    }

    state.nearNpc = nearNpc;
    state.nearEst = nearEst;
    hud.setPrompts({
      npcLabel: nearNpc ? `Parler / Acheter — ${nearNpc.data.name}` : null,
      estLabel: nearEst ? `Services & Boutique — ${nearEst.name}` : null
    });
  }

  animateCharacterWalk(player.limbs, elapsed, moving ? 1 : 0);

  const camDist = 11.5;
  const camHeight = 6.0;
  const desiredCam = new THREE.Vector3(
    player.group.position.x - Math.sin(cameraYaw) * camDist,
    player.group.position.y + camHeight,
    player.group.position.z - Math.cos(cameraYaw) * camDist
  );
  camera.position.lerp(desiredCam, Math.min(1, dt * 7));
  camera.lookAt(player.group.position.x, player.group.position.y + 1.8, player.group.position.z);

  if (state.started) {
    hud.drawMinimap(player.group.position, DEFAULT_NPCS);
    const gps = worldToGps(player.group.position.x, player.group.position.z);
    hud.gpsCoordsEl.textContent = `${gps.lat.toFixed(4)}° N, ${gps.lon.toFixed(4)}° E`;
  }

  renderer.render(scene, camera);
}

animate();
