import * as THREE from "three";

export type MatSpec = Partial<{
  color: [number, number, number];
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  transmission: number;
  thickness: number;
  ior: number;
  emissive: [number, number, number];
  emissiveIntensity: number;
  envMapIntensity: number;
  sheen: number;
  sheenColor: [number, number, number];
}>;

// Art direction for the ferrari.glb material set (all originally flat
// MeshStandardMaterial factors baked from an FBX source with no textures).
// Tuned for a soft, balanced studio look rather than mirror-bright highlights.
export const MATERIAL_LIBRARY: Record<string, MatSpec> = {
  Body_Color: {
    color: [0.009, 0.009, 0.0115],
    metalness: 0.6,
    roughness: 0.19,
    clearcoat: 1,
    clearcoatRoughness: 0.13,
    envMapIntensity: 0.82,
  },
  _0098_DodgerBlue: {
    color: [0.018, 0.018, 0.022],
    metalness: 0.5,
    roughness: 0.36,
    clearcoat: 0.35,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.85,
  },
  Ferrari_Yellow: {
    color: [0.62, 0.5, 0.3],
    metalness: 0.85,
    roughness: 0.28,
    clearcoat: 0.6,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.0,
  },
  metal_chrome: {
    color: [0.68, 0.68, 0.7],
    metalness: 1,
    roughness: 0.16,
    envMapIntensity: 0.88,
  },
  metal_gray: {
    color: [0.19, 0.19, 0.21],
    metalness: 0.82,
    roughness: 0.38,
    envMapIntensity: 0.9,
  },
  plastic_gray: {
    color: [0.045, 0.045, 0.05],
    metalness: 0.08,
    roughness: 0.58,
    envMapIntensity: 0.6,
  },
  Glass_Gray: {
    color: [0.018, 0.022, 0.028],
    metalness: 0,
    roughness: 0.08,
    transmission: 1,
    thickness: 0.35,
    ior: 1.45,
    envMapIntensity: 0.85,
  },
  Projector_Glass: {
    color: [0.8, 0.8, 0.82],
    metalness: 0,
    roughness: 0.12,
    transmission: 0.85,
    thickness: 0.15,
    ior: 1.4,
    emissive: [1, 0.96, 0.85],
    emissiveIntensity: 0.55,
  },
  Taillight_Glass: {
    color: [0.42, 0.02, 0.02],
    metalness: 0,
    roughness: 0.2,
    transmission: 0.35,
    emissive: [1, 0.04, 0.04],
    emissiveIntensity: 0.8,
  },
  Turn_Signal_LED: {
    color: [0.75, 0.3, 0.05],
    metalness: 0,
    roughness: 0.25,
    emissive: [1, 0.45, 0.05],
    emissiveIntensity: 0.7,
  },
  Leather_red: {
    color: [0.05, 0.02, 0.02],
    metalness: 0,
    roughness: 0.6,
    sheen: 0.3,
    sheenColor: [0.4, 0.15, 0.12],
  },
  Leather: {
    color: [0.03, 0.03, 0.035],
    metalness: 0,
    roughness: 0.55,
    sheen: 0.25,
    sheenColor: [0.3, 0.27, 0.22],
  },
  Interior_dark: {
    color: [0.02, 0.02, 0.022],
    metalness: 0.05,
    roughness: 0.6,
  },
  Interior_light: {
    color: [0.09, 0.085, 0.08],
    metalness: 0.05,
    roughness: 0.55,
  },
  Carpet: {
    color: [0.02, 0.02, 0.02],
    metalness: 0,
    roughness: 0.95,
  },
  Carbon_Fiber: {
    color: [0.013, 0.013, 0.015],
    metalness: 0.4,
    roughness: 0.26,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1,
  },
  Tires: {
    color: [0.015, 0.015, 0.015],
    metalness: 0,
    roughness: 0.92,
  },
};

// Per-node overrides take priority over the material-name lookup above —
// several unrelated parts (calipers, rotors, wheel faces vs rims) share the
// same glTF material slot, so we differentiate them by their node name instead.
export const NODE_OVERRIDES: Record<string, MatSpec> = {
  // combined brake rotor mesh — mistakenly assigned the taillight glass slot
  // in the source file, so it must be fully replaced rather than tweaked.
  brakes: {
    color: [0.075, 0.075, 0.08],
    metalness: 0.55,
    roughness: 0.42,
    envMapIntensity: 0.8,
  },
  // per-wheel caliper — brand-gold accent visible through the spokes
  brake: {
    color: [0.5, 0.38, 0.16],
    metalness: 0.7,
    roughness: 0.32,
    clearcoat: 0.4,
    clearcoatRoughness: 0.3,
    envMapIntensity: 1.0,
  },
  // satin wheel face
  wheel: {
    color: [0.16, 0.16, 0.17],
    metalness: 0.78,
    roughness: 0.42,
    envMapIntensity: 0.85,
  },
};

const RIM_PREFIX = "rim_";
const RIM_SPEC: MatSpec = {
  color: [0.52, 0.52, 0.54],
  metalness: 0.95,
  roughness: 0.16,
  envMapIntensity: 1.15,
};

function resolveSpec(materialName: string, nodeName: string): MatSpec | undefined {
  if (nodeName in NODE_OVERRIDES) return NODE_OVERRIDES[nodeName];
  if (nodeName.startsWith(RIM_PREFIX)) return RIM_SPEC;
  return MATERIAL_LIBRARY[materialName];
}

const DUST_COLOR = new THREE.Color(0.34, 0.31, 0.26);

/** Mutates a resolved spec to look neglected: hazy clearcoat, dulled metal,
 * fogged glass, dead lights — used for the "before" detailing shot. */
function dirtyTransform(spec: MatSpec): MatSpec {
  const color = spec.color ? new THREE.Color(...spec.color) : new THREE.Color(0.5, 0.5, 0.5);
  color.lerp(DUST_COLOR, 0.34);
  return {
    ...spec,
    color: [color.r, color.g, color.b],
    roughness: Math.min(0.94, (spec.roughness ?? 0.5) + 0.52),
    clearcoat: (spec.clearcoat ?? 0) * 0.08,
    clearcoatRoughness: Math.min(1, (spec.clearcoatRoughness ?? 0.1) + 0.6),
    envMapIntensity: (spec.envMapIntensity ?? 1) * 0.22,
    transmission: (spec.transmission ?? 0) * 0.4,
    emissiveIntensity: (spec.emissiveIntensity ?? 0) * 0.08,
  };
}

let swirlTexture: THREE.CanvasTexture | null = null;
function getSwirlTexture(): THREE.CanvasTexture {
  if (swirlTexture) return swirlTexture;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#6e6e6e";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 260; i++) {
    const cx = Math.random() * size;
    const cy = Math.random() * size;
    const r = 8 + Math.random() * 46;
    const a0 = Math.random() * Math.PI * 2;
    const a1 = a0 + Math.random() * Math.PI * 1.4;
    ctx.strokeStyle = `rgba(255,255,255,${0.1 + Math.random() * 0.16})`;
    ctx.lineWidth = 1.4 + Math.random() * 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.4, 1.1);
  swirlTexture = tex;
  return tex;
}

export function buildCarMaterial(
  materialName: string,
  nodeName: string,
  opts: { dirty?: boolean; cheap?: boolean } = {}
): THREE.MeshPhysicalMaterial {
  let spec = resolveSpec(materialName, nodeName) ?? {};
  if (opts.dirty) spec = dirtyTransform(spec);

  // `transmission` triggers three.js's refraction render pass (an extra
  // render-to-texture of the scene per transmissive material) — one of the
  // single most expensive PBR features on mobile GPUs. Swap it for plain
  // alpha transparency there instead; visually very close for small glass
  // panes, at a fraction of the cost.
  const useTransmission = (spec.transmission ?? 0) > 0 && !opts.cheap;

  const mat = new THREE.MeshPhysicalMaterial({
    color: spec.color ? new THREE.Color(...spec.color) : new THREE.Color(0.06, 0.06, 0.065),
    metalness: spec.metalness ?? 0.4,
    roughness: spec.roughness ?? 0.5,
    clearcoat: spec.clearcoat ?? 0,
    clearcoatRoughness: spec.clearcoatRoughness ?? 0.1,
    transmission: useTransmission ? spec.transmission : 0,
    thickness: useTransmission ? spec.thickness ?? 0 : 0,
    ior: spec.ior ?? 1.5,
    envMapIntensity: spec.envMapIntensity ?? 1,
    sheen: spec.sheen ?? 0,
  });

  if ((spec.transmission ?? 0) > 0 && !useTransmission) {
    mat.transparent = true;
    mat.opacity = 0.6;
  }

  if (spec.sheenColor) {
    mat.sheenColor = new THREE.Color(...spec.sheenColor);
  }

  if (spec.emissive) {
    mat.emissive = new THREE.Color(...spec.emissive);
    mat.emissiveIntensity = spec.emissiveIntensity ?? 1;
  }

  if (opts.dirty && materialName === "Body_Color" && typeof document !== "undefined") {
    mat.roughnessMap = getSwirlTexture();
  }

  mat.name = materialName;
  return mat;
}

export function applyCarMaterials(
  root: THREE.Object3D,
  opts: { dirty?: boolean; cheap?: boolean } = {}
) {
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.castShadow = true;
    child.receiveShadow = true;
    const src = child.material as THREE.Material & { name?: string };
    child.material = buildCarMaterial(src.name || "", child.name || "", opts);
  });
}
