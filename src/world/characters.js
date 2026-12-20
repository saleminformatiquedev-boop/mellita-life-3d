import * as THREE from 'three';

export function createCharacter({
  shirtColor = 0x20a6a0,
  pantsColor = 0x1e293b,
  hatColor = 0xe7d6b5,
  isPlayer = false,
  label = ''
} = {}) {
  const group = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.7 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.6 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.7 });
  const hatMat = new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.8 });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.9, 0.42), shirtMat);
  torso.position.y = 1.35;
  torso.castShadow = true;
  group.add(torso);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), skinMat);
  head.position.y = 2.12;
  head.castShadow = true;
  group.add(head);

  // Hat (brim + crown)
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 16), hatMat);
  brim.position.y = 2.34;
  brim.castShadow = true;
  group.add(brim);

  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.24, 16), hatMat);
  crown.position.y = 2.48;
  crown.castShadow = true;
  group.add(crown);

  // Tourist backpack
  if (isPlayer) {
    const packMat = new THREE.MeshStandardMaterial({ color: 0xd97757, roughness: 0.6 });
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.65, 0.25), packMat);
    pack.position.set(0, 1.38, -0.32);
    pack.castShadow = true;
    group.add(pack);
  }

  // Arms
  const armGeo = new THREE.BoxGeometry(0.2, 0.75, 0.2);
  const leftArm = new THREE.Mesh(armGeo, shirtMat);
  leftArm.position.set(-0.5, 1.35, 0);
  leftArm.castShadow = true;
  group.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, shirtMat);
  rightArm.position.set(0.5, 1.35, 0);
  rightArm.castShadow = true;
  group.add(rightArm);

  // Legs
  const legGeo = new THREE.BoxGeometry(0.24, 0.82, 0.24);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.19, 0.45, 0);
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, pantsMat);
  rightLeg.position.set(0.19, 0.45, 0);
  rightLeg.castShadow = true;
  group.add(rightLeg);

  // Floating nameplate sprite for NPCs
  let markerMesh = null;
  if (!isPlayer && label) {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 72;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(7, 91, 103, 0.88)';
    ctx.beginPath();
    ctx.roundRect(10, 10, 300, 52, 16);
    ctx.fill();
    ctx.strokeStyle = '#E7D6B5';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#F8F6EF';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 160, 36);

    const texture = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
    sprite.position.set(0, 3.25, 0);
    sprite.scale.set(2.8, 0.65, 1);
    group.add(sprite);

    // Floating golden quest diamond above NPC
    markerMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24),
      new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xd97706,
        emissiveIntensity: 0.45,
        roughness: 0.25
      })
    );
    markerMesh.position.set(0, 3.9, 0);
    group.add(markerMesh);
  }

  return {
    group,
    limbs: { leftArm, rightArm, leftLeg, rightLeg },
    markerMesh
  };
}

export function animateCharacterWalk(limbs, time, speedFactor) {
  const swing = Math.sin(time * 9) * 0.65 * speedFactor;
  limbs.leftLeg.rotation.x = swing;
  limbs.rightLeg.rotation.x = -swing;
  limbs.leftArm.rotation.x = -swing * 0.85;
  limbs.rightArm.rotation.x = swing * 0.85;
}
