import * as THREE from 'three';

/**
 * Palette & PBR Materials — Minimalis Modern
 * Semua material menggunakan MeshStandardMaterial (glTF 2.0 PBR compatible)
 * dengan nama yang rapi agar mudah diedit di Blender (Principled BSDF).
 */
export function createMaterials() {
  const mat = (name, props) => {
    const m = new THREE.MeshStandardMaterial(props);
    m.name = name;
    return m;
  };

  return {
    // Structure
    wallInterior: mat('Mat_Wall_OffWhite', {
      color: 0xf4f2ed,
      roughness: 0.9,
      metalness: 0.0,
    }),
    wallExterior: mat('Mat_Wall_ExteriorGrey', {
      color: 0xd8d6d0,
      roughness: 0.92,
      metalness: 0.0,
    }),
    wallAccent: mat('Mat_Wall_AccentGreige', {
      color: 0xe5e0d8,
      roughness: 0.88,
      metalness: 0.0,
    }),
    ceiling: mat('Mat_Ceiling_PureWhite', {
      color: 0xfafaf8,
      roughness: 0.92,
      metalness: 0.0,
    }),
    roofOuter: mat('Mat_Roof_Charcoal', {
      color: 0x3b3f46,
      roughness: 0.78,
      metalness: 0.15,
    }),
    skirting: mat('Mat_Skirting_White', {
      color: 0xf9f8f5,
      roughness: 0.55,
      metalness: 0.0,
    }),

    // Woods
    floorWood: mat('Mat_Floor_LightOak', {
      color: 0xc9a882,
      roughness: 0.62,
      metalness: 0.0,
    }),
    floorWoodAlt: mat('Mat_Floor_LightOakAlt', {
      color: 0xc29f78,
      roughness: 0.65,
      metalness: 0.0,
    }),
    woodLight: mat('Mat_Wood_LightOak', {
      color: 0xd4b592,
      roughness: 0.55,
      metalness: 0.0,
    }),
    woodMedium: mat('Mat_Wood_WarmOak', {
      color: 0xb68d63,
      roughness: 0.58,
      metalness: 0.0,
    }),
    woodDark: mat('Mat_Wood_Walnut', {
      color: 0x6e513b,
      roughness: 0.52,
      metalness: 0.0,
    }),

    // Metals & Glass
    metalBlack: mat('Mat_Metal_MatteBlack', {
      color: 0x222428,
      roughness: 0.38,
      metalness: 0.78,
    }),
    metalChrome: mat('Mat_Metal_BrushedSteel', {
      color: 0xcfd4dc,
      roughness: 0.25,
      metalness: 0.88,
    }),
    metalBrass: mat('Mat_Metal_WarmBrass', {
      color: 0xc8a96e,
      roughness: 0.3,
      metalness: 0.82,
    }),
    glass: mat('Mat_Glass_Clear', {
      color: 0xdff1ff,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.28,
    }),

    // Fabrics & Soft Furnishings
    fabricBed: mat('Mat_Fabric_LinenWhite', {
      color: 0xf7f5f0,
      roughness: 0.92,
      metalness: 0.0,
    }),
    fabricDuvet: mat('Mat_Fabric_SageGrey', {
      color: 0xa9b3aa,
      roughness: 0.94,
      metalness: 0.0,
    }),
    fabricHeadboard: mat('Mat_Fabric_WarmTaupe', {
      color: 0xc4bcb0,
      roughness: 0.9,
      metalness: 0.0,
    }),
    fabricPillowAccent: mat('Mat_Fabric_Terracotta', {
      color: 0xc2846b,
      roughness: 0.9,
      metalness: 0.0,
    }),
    fabricCurtain: mat('Mat_Fabric_SheerCream', {
      color: 0xf1ede4,
      roughness: 0.95,
      metalness: 0.0,
    }),
    fabricRug: mat('Mat_Fabric_RugBeige', {
      color: 0xe2dcd2,
      roughness: 0.96,
      metalness: 0.0,
    }),
    fabricChair: mat('Mat_Fabric_CharcoalGrey', {
      color: 0x4b5058,
      roughness: 0.85,
      metalness: 0.0,
    }),

    // Furniture Surfaces & Decor
    matteWhite: mat('Mat_Cabinet_MatteWhite', {
      color: 0xf2f1ed,
      roughness: 0.45,
      metalness: 0.02,
    }),
    screenDark: mat('Mat_Tech_ScreenDark', {
      color: 0x161920,
      roughness: 0.15,
      metalness: 0.2,
    }),
    ceramicWhite: mat('Mat_Ceramic_OffWhite', {
      color: 0xedeae2,
      roughness: 0.35,
      metalness: 0.0,
    }),
    ceramicSage: mat('Mat_Ceramic_Sage', {
      color: 0x8ea08f,
      roughness: 0.35,
      metalness: 0.0,
    }),
    plantLeaf: mat('Mat_Plant_GreenLeaf', {
      color: 0x4b744d,
      roughness: 0.65,
      metalness: 0.0,
    }),
    soil: mat('Mat_Plant_Soil', {
      color: 0x4a382c,
      roughness: 0.95,
      metalness: 0.0,
    }),
    lampShade: mat('Mat_Lamp_WarmShade', {
      color: 0xfbf5e6,
      emissive: 0xffd79e,
      emissiveIntensity: 0.45,
      roughness: 0.75,
      metalness: 0.0,
    }),
    lampBulb: mat('Mat_Lamp_WarmBulb', {
      color: 0xfff8e7,
      emissive: 0xffdfa8,
      emissiveIntensity: 1.2,
      roughness: 0.2,
      metalness: 0.0,
    }),
    bookCover1: mat('Mat_Book_Navy', { color: 0x35495e, roughness: 0.75 }),
    bookCover2: mat('Mat_Book_Ochre', { color: 0xc99c5b, roughness: 0.75 }),
    bookCover3: mat('Mat_Book_Sage', { color: 0x6f8776, roughness: 0.75 }),
    bookCover4: mat('Mat_Book_Cream', { color: 0xe7dfd3, roughness: 0.75 }),
  };
}
