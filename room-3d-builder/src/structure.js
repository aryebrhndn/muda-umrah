import * as THREE from 'three';

export const ROOM = {
  width: 4.6,   // X: -2.3 .. +2.3
  depth: 3.8,   // Z: -1.9 .. +1.9
  height: 2.9,  // Y: 0 .. 2.9
  wallT: 0.16,  // Wall thickness
};

function makeBox(name, w, h, d, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.name = name;
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Membangun struktur ruangan lengkap:
 * - Lantai parket kayu + plint (skirting board)
 * - 4 Dinding dengan bukaan jendela & pintu asli (tanpa Z-fighting)
 * - Jendela modern + kusen + kaca transparan + gorden
 * - Pintu modern + kusen + gagang + engsel
 * - Plafon + lampu langit-langit + atap miring minimalis
 */
export function buildStructure(mats) {
  const structure = new THREE.Group();
  structure.name = 'Structure';

  const { width: W, depth: D, height: H, wallT: T } = ROOM;
  const halfW = W / 2;
  const halfD = D / 2;

  // ---------------------------------------------------------------------------
  // 1. FLOOR (Wood Plank Floor + Concrete Subfloor)
  // ---------------------------------------------------------------------------
  const floorGroup = new THREE.Group();
  floorGroup.name = 'Floor_Wood_Planks';

  // Concrete base slab extending under walls
  floorGroup.add(
    makeBox('Floor_Slab', W + T * 2, 0.14, D + T * 2, mats.wallExterior, 0, -0.07, 0)
  );

  // Subtle plank strips along Z for realistic wood floor rhythm
  const plankCount = 16;
  const plankW = W / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const px = -halfW + plankW * (i + 0.5);
    const plankMat = i % 2 === 0 ? mats.floorWood : mats.floorWoodAlt;
    const plank = makeBox(
      `Floor_Plank_${String(i + 1).padStart(2, '0')}`,
      plankW - 0.004,
      0.014,
      D,
      plankMat,
      px,
      0.007,
      0
    );
    plank.castShadow = false;
    floorGroup.add(plank);
  }
  structure.add(floorGroup);

  // ---------------------------------------------------------------------------
  // 2. WALL BACK (Z = -halfD) + Vertical Wood Slat Feature Wall
  // ---------------------------------------------------------------------------
  const wallBack = new THREE.Group();
  wallBack.name = 'Wall_Back';

  wallBack.add(
    makeBox('Wall_Back_Main', W + T * 2, H, T, mats.wallAccent, 0, H / 2, -halfD - T / 2)
  );
  // Baseboard / Skirting
  wallBack.add(
    makeBox('Skirting_Back', W, 0.09, 0.02, mats.skirting, 0, 0.045, -halfD + 0.01)
  );

  // Minimalist vertical wood slats behind bed area (X: -1.85 to +1.25)
  const slatGroup = new THREE.Group();
  slatGroup.name = 'Accent_Wood_Slats';
  const slatStart = -1.85;
  const slatEnd = 1.25;
  const slatSpacing = 0.085;
  let slatIdx = 1;
  for (let x = slatStart; x <= slatEnd; x += slatSpacing) {
    slatGroup.add(
      makeBox(
        `Wood_Slat_${String(slatIdx++).padStart(2, '0')}`,
        0.036,
        H - 0.12,
        0.025,
        mats.woodLight,
        x,
        (H + 0.09) / 2,
        -halfD + 0.014
      )
    );
  }
  wallBack.add(slatGroup);
  structure.add(wallBack);

  // ---------------------------------------------------------------------------
  // 3. WALL LEFT (X = -halfW) with REAL Window Cutout (Z: -0.85..+1.15, Y: 0.85..2.35)
  // ---------------------------------------------------------------------------
  const wallLeft = new THREE.Group();
  wallLeft.name = 'Wall_Left';

  const winZ1 = -0.85;
  const winZ2 = 1.15;
  const winY1 = 0.85;
  const winY2 = 2.35;
  const winW = winZ2 - winZ1;
  const winH = winY2 - winY1;
  const winCenterZ = (winZ1 + winZ2) / 2;
  const winCenterY = (winY1 + winY2) / 2;
  const leftX = -halfW - T / 2;

  // Pier back: Z from -halfD to winZ1
  const leftBackLen = winZ1 - -halfD;
  wallLeft.add(
    makeBox('Wall_Left_PierBack', T, H, leftBackLen, mats.wallInterior, leftX, H / 2, -halfD + leftBackLen / 2)
  );
  // Pier front: Z from winZ2 to +halfD
  const leftFrontLen = halfD - winZ2;
  wallLeft.add(
    makeBox('Wall_Left_PierFront', T, H, leftFrontLen, mats.wallInterior, leftX, H / 2, winZ2 + leftFrontLen / 2)
  );
  // Below window (sill wall)
  wallLeft.add(
    makeBox('Wall_Left_SillWall', T, winY1, winW, mats.wallInterior, leftX, winY1 / 2, winCenterZ)
  );
  // Above window (header wall)
  const leftHeaderH = H - winY2;
  wallLeft.add(
    makeBox('Wall_Left_HeaderWall', T, leftHeaderH, winW, mats.wallInterior, leftX, winY2 + leftHeaderH / 2, winCenterZ)
  );
  // Skirting Left
  wallLeft.add(
    makeBox('Skirting_Left', 0.02, 0.09, D, mats.skirting, -halfW + 0.01, 0.045, 0)
  );
  structure.add(wallLeft);

  // ---------------------------------------------------------------------------
  // 4. WINDOW ASSEMBLY (Frame, Mullions, Sill, Glass, Curtain Rod & Curtains)
  // ---------------------------------------------------------------------------
  const windowGroup = new THREE.Group();
  windowGroup.name = 'Window_Main';
  const frameT = 0.055;
  const frameD = T + 0.03;

  // Outer frame (matte black aluminum)
  windowGroup.add(makeBox('Window_Frame_Top', frameD, frameT, winW, mats.metalBlack, leftX, winY2 - frameT / 2, winCenterZ));
  windowGroup.add(makeBox('Window_Frame_Bottom', frameD, frameT, winW, mats.metalBlack, leftX, winY1 + frameT / 2, winCenterZ));
  windowGroup.add(makeBox('Window_Frame_Back', frameD, winH, frameT, mats.metalBlack, leftX, winCenterY, winZ1 + frameT / 2));
  windowGroup.add(makeBox('Window_Frame_Front', frameD, winH, frameT, mats.metalBlack, leftX, winCenterY, winZ2 - frameT / 2));

  // Center vertical mullion & transom bar
  windowGroup.add(makeBox('Window_Mullion_Center', frameD * 0.7, winH - frameT * 2, 0.04, mats.metalBlack, leftX, winCenterY, winCenterZ));
  windowGroup.add(makeBox('Window_Transom_Top', frameD * 0.6, 0.035, winW - frameT * 2, mats.metalBlack, leftX, winY2 - 0.38, winCenterZ));

  // Wooden interior window sill
  windowGroup.add(makeBox('Window_Sill_Wood', T + 0.08, 0.035, winW + 0.14, mats.woodLight, leftX + 0.03, winY1 + 0.01, winCenterZ));

  // Glass pane
  const glass = makeBox('Window_Glass', 0.015, winH - frameT * 2, winW - frameT * 2, mats.glass, leftX, winCenterY, winCenterZ);
  glass.castShadow = false;
  windowGroup.add(glass);

  // Curtain rod & minimalist pleated curtains
  const rodGeo = new THREE.CylinderGeometry(0.012, 0.012, winW + 0.56, 16);
  const rod = new THREE.Mesh(rodGeo, mats.metalBlack);
  rod.name = 'Curtain_Rod';
  rod.rotation.x = Math.PI / 2;
  rod.position.set(-halfW + 0.09, winY2 + 0.16, winCenterZ);
  windowGroup.add(rod);

  // Curtain brackets
  [-winW / 2 - 0.22, winW / 2 + 0.22].forEach((offset, idx) => {
    windowGroup.add(
      makeBox(`Curtain_Bracket_${idx + 1}`, 0.09, 0.025, 0.025, mats.metalBlack, -halfW + 0.045, winY2 + 0.16, winCenterZ + offset)
    );
  });

  // Pleated Curtain Panels (left & right of window)
  const buildCurtainPanel = (name, zCenter) => {
    const panel = new THREE.Group();
    panel.name = name;
    const folds = 5;
    const panelH = winY2 + 0.12 - 0.04;
    for (let i = 0; i < folds; i++) {
      const fGeo = new THREE.CylinderGeometry(0.032, 0.038, panelH, 10);
      const fold = new THREE.Mesh(fGeo, mats.fabricCurtain);
      fold.name = `${name}_Fold_${i + 1}`;
      fold.position.set(-halfW + 0.09 + (i % 2) * 0.014, panelH / 2 + 0.03, zCenter + (i - 2) * 0.055);
      fold.castShadow = true;
      fold.receiveShadow = true;
      panel.add(fold);
    }
    return panel;
  };
  windowGroup.add(buildCurtainPanel('Curtain_Left', winZ1 - 0.08));
  windowGroup.add(buildCurtainPanel('Curtain_Right', winZ2 + 0.08));
  structure.add(windowGroup);

  // ---------------------------------------------------------------------------
  // 5. WALL RIGHT (X = +halfW) with REAL Door Cutout (Z: +0.65..+1.55, Y: 0..2.15)
  // ---------------------------------------------------------------------------
  const wallRight = new THREE.Group();
  wallRight.name = 'Wall_Right';

  const doorZ1 = 0.65;
  const doorZ2 = 1.55;
  const doorH = 2.15;
  const doorW = doorZ2 - doorZ1;
  const doorCenterZ = (doorZ1 + doorZ2) / 2;
  const rightX = halfW + T / 2;

  // Back pier: -halfD to doorZ1
  const rightBackLen = doorZ1 - -halfD;
  wallRight.add(
    makeBox('Wall_Right_PierBack', T, H, rightBackLen, mats.wallInterior, rightX, H / 2, -halfD + rightBackLen / 2)
  );
  // Front pier: doorZ2 to +halfD
  const rightFrontLen = halfD - doorZ2;
  wallRight.add(
    makeBox('Wall_Right_PierFront', T, H, rightFrontLen, mats.wallInterior, rightX, H / 2, doorZ2 + rightFrontLen / 2)
  );
  // Door header
  const doorHeaderH = H - doorH;
  wallRight.add(
    makeBox('Wall_Right_DoorHeader', T, doorHeaderH, doorW, mats.wallInterior, rightX, doorH + doorHeaderH / 2, doorCenterZ)
  );
  // Skirting Right (split around door)
  wallRight.add(
    makeBox('Skirting_Right_Back', 0.02, 0.09, rightBackLen, mats.skirting, halfW - 0.01, 0.045, -halfD + rightBackLen / 2)
  );
  wallRight.add(
    makeBox('Skirting_Right_Front', 0.02, 0.09, rightFrontLen, mats.skirting, halfW - 0.01, 0.045, doorZ2 + rightFrontLen / 2)
  );
  structure.add(wallRight);

  // ---------------------------------------------------------------------------
  // 6. DOOR ASSEMBLY (Frame + Pivoted Modern Flush Door + Matte Black Handle)
  // ---------------------------------------------------------------------------
  const doorGroup = new THREE.Group();
  doorGroup.name = 'Door_Main';
  const jambT = 0.045;
  const jambD = T + 0.03;

  doorGroup.add(makeBox('Door_Frame_Top', jambD, jambT, doorW + 0.04, mats.woodMedium, rightX, doorH - jambT / 2, doorCenterZ));
  doorGroup.add(makeBox('Door_Frame_Back', jambD, doorH, jambT, mats.woodMedium, rightX, doorH / 2, doorZ1 + jambT / 2));
  doorGroup.add(makeBox('Door_Frame_Front', jambD, doorH, jambT, mats.woodMedium, rightX, doorH / 2, doorZ2 - jambT / 2));

  // Pivoted door leaf (hinged at Z = doorZ2 - jambT, slightly ajar for architectural charm or easily rotated in Blender!)
  const doorPivot = new THREE.Group();
  doorPivot.name = 'Door_Leaf_Pivot';
  doorPivot.position.set(halfW + 0.03, 0, doorZ2 - jambT);
  doorPivot.rotation.y = 0.14; // Slightly open (~8 deg), can be set to 0 in Blender

  const leafW = doorW - jambT * 2 - 0.01;
  const leafH = doorH - jambT - 0.01;
  const leafT = 0.045;

  doorPivot.add(makeBox('Door_Leaf', leafT, leafH, leafW, mats.woodLight, 0, leafH / 2 + 0.005, -leafW / 2));
  // Subtle minimalist vertical accent groove strip
  doorPivot.add(makeBox('Door_Accent_Inlay', leafT + 0.004, leafH - 0.24, 0.018, mats.metalBlack, 0, leafH / 2 + 0.005, -leafW + 0.18));

  // Lever Handle (both sides)
  const handleY = 1.02;
  const handleZ = -leafW + 0.09;
  doorPivot.add(makeBox('Door_Handle_Rosette', leafT + 0.02, 0.055, 0.055, mats.metalBlack, 0, handleY, handleZ));
  doorPivot.add(makeBox('Door_Handle_Spindle', leafT + 0.11, 0.018, 0.018, mats.metalBlack, 0, handleY, handleZ));
  doorPivot.add(makeBox('Door_Handle_Lever_In', 0.018, 0.02, 0.13, mats.metalBlack, -leafT / 2 - 0.05, handleY, handleZ + 0.055));
  doorPivot.add(makeBox('Door_Handle_Lever_Out', 0.018, 0.02, 0.13, mats.metalBlack, leafT / 2 + 0.05, handleY, handleZ + 0.055));

  doorGroup.add(doorPivot);
  structure.add(doorGroup);

  // ---------------------------------------------------------------------------
  // 7. WALL FRONT (Z = +halfD) — Toggleable in Cutaway View!
  // ---------------------------------------------------------------------------
  const wallFront = new THREE.Group();
  wallFront.name = 'Wall_Front';
  wallFront.add(
    makeBox('Wall_Front_Main', W + T * 2, H, T, mats.wallInterior, 0, H / 2, halfD + T / 2)
  );
  wallFront.add(
    makeBox('Skirting_Front', W, 0.09, 0.02, mats.skirting, 0, 0.045, halfD - 0.01)
  );
  structure.add(wallFront);

  // ---------------------------------------------------------------------------
  // 8. CEILING & MODERN PITCHED ROOF — Toggleable!
  // ---------------------------------------------------------------------------
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Ceiling_And_Roof';

  // Flat interior ceiling slab
  roofGroup.add(
    makeBox('Ceiling_Slab', W + T * 2, 0.12, D + T * 2, mats.ceiling, 0, H + 0.06, 0)
  );

  // Recessed perimeter ceiling cove trim (adds crisp architectural shadow line)
  roofGroup.add(makeBox('Ceiling_Cove_Back', W, 0.06, 0.18, mats.ceiling, 0, H - 0.03, -halfD + 0.09));
  roofGroup.add(makeBox('Ceiling_Cove_Front', W, 0.06, 0.18, mats.ceiling, 0, H - 0.03, halfD - 0.09));
  roofGroup.add(makeBox('Ceiling_Cove_Left', 0.18, 0.06, D - 0.36, mats.ceiling, -halfW + 0.09, H - 0.03, 0));
  roofGroup.add(makeBox('Ceiling_Cove_Right', 0.18, 0.06, D - 0.36, mats.ceiling, halfW - 0.09, H - 0.03, 0));

  // Modern Minimalist Mono-Pitch Roof Overhang (sloped gently toward back)
  const overhang = 0.28;
  const roofW = W + T * 2 + overhang * 2;
  const roofD = D + T * 2 + overhang * 2;
  const roofDeck = makeBox('Roof_Modern_Deck', roofW, 0.14, roofD, mats.roofOuter, 0, H + 0.34, 0);
  roofDeck.rotation.x = -0.08; // Gentle modern architectural slope
  roofGroup.add(roofDeck);

  // Roof fascia / parapet support wedges (clean modern box roof look)
  roofGroup.add(makeBox('Roof_Parapet_Front', W + T * 2, 0.34, T, mats.wallExterior, 0, H + 0.24, halfD + T / 2));
  roofGroup.add(makeBox('Roof_Parapet_Back', W + T * 2, 0.08, T, mats.wallExterior, 0, H + 0.12, -halfD - T / 2));

  // Modern Flush-Mount Ceiling Light Fixture
  const lightFixture = new THREE.Group();
  lightFixture.name = 'Ceiling_Light_Fixture';
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 32), mats.metalBlack);
  rim.name = 'Ceiling_Light_Rim';
  rim.position.set(0, H - 0.02, 0);
  lightFixture.add(rim);

  const diffuser = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.045, 32), mats.lampBulb);
  diffuser.name = 'Ceiling_Light_Diffuser';
  diffuser.position.set(0, H - 0.025, 0);
  lightFixture.add(diffuser);
  roofGroup.add(lightFixture);

  structure.add(roofGroup);

  return {
    structure,
    parts: {
      roofGroup,
      wallFront,
      wallRight,
      doorGroup,
      windowGroup,
    },
  };
}
