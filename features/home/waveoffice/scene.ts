import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  Light,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Raycaster,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  Texture,
  TextureLoader,
  Timer,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { buildWaveOffice } from "./scene-core.js";

/** Only the classes the scene uses, so the bundler can drop the rest of three. */
const sceneClasses = {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Raycaster,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TextureLoader,
  Timer,
  TorusGeometry,
  Vector2,
  Vector3,
};

export type OfficeCharacter = {
  id: string;
  name: string;
  role: string;
  human: boolean;
  act: string;
};

export type WaveOfficeOptions = {
  /** Called when a character is tapped (null clears the selection). */
  onSelect(id: string | null): void;
  /** Called when the selected character's current activity changes. */
  onActivity(id: string): void;
  /** Element positioned over the selected character each frame. */
  getBubble(): HTMLElement | null;
  reducedShadows: boolean;
};

export type WaveOfficeHandle = {
  zoomBy(factor: number): void;
  reset(): void;
  select(id: string | null): void;
  character(id: string): OfficeCharacter | null;
  dispose(): void;
};

type Built = {
  g: {
    ro: ResizeObserver;
    io: IntersectionObserver;
    off: (() => void)[];
    view: { th: number; ph: number; rad: number; auto: boolean };
    place(): void;
    raf: number;
  };
  scene: Scene;
  chars: Record<string, OfficeCharacter>;
  getBub(): string | null;
  setBub(id: string | null): void;
};

export const OFFICE_LOGO_SRC = "/logo/taskwaveph-logo-on-dark.png";

/**
 * Builds the interactive 3D WaveOffice on `canvas`.
 * Throws when WebGL is unavailable; callers fall back to the static floor view.
 */
export function createWaveOffice(
  canvas: HTMLCanvasElement,
  options: WaveOfficeOptions,
): WaveOfficeHandle {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  let disposed = false;
  let built: Built;
  try {
    built = buildWaveOffice(sceneClasses, canvas, {
      ...options,
      renderer,
      isDisposed: () => disposed,
      logoSrc: OFFICE_LOGO_SRC,
    }) as Built;
  } catch (error) {
    disposed = true;
    renderer.dispose();
    renderer.forceContextLoss();
    throw error;
  }
  const { g, scene, chars } = built;
  // Narrow canvases start closer so the office is not lost in the frame.
  const startRadius = () => (canvas.clientWidth < 640 ? 36 : 47);
  g.view.rad = startRadius();
  g.place();
  return {
    zoomBy(factor) {
      g.view.rad *= factor;
      g.view.auto = false;
      g.place();
    },
    reset() {
      Object.assign(g.view, {
        th: 0.32,
        ph: 0.92,
        rad: startRadius(),
        auto: true,
      });
      g.place();
      built.setBub(null);
    },
    select(id) {
      built.setBub(id && chars[id] ? id : null);
    },
    character(id) {
      const c = chars[id];
      return c
        ? { id: c.id, name: c.name, role: c.role, human: !!c.human, act: c.act }
        : null;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(g.raf);
      g.ro.disconnect();
      g.io.disconnect();
      g.off.forEach((remove) => remove());
      scene.traverse((object) => {
        // Lights own their shadow maps.
        if (object instanceof Light) object.dispose();
        const mesh = object as Mesh;
        mesh.geometry?.dispose();
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : mesh.material
            ? [mesh.material]
            : [];
        for (const material of materials) {
          for (const value of Object.values(material))
            if (value instanceof Texture) value.dispose();
          material.dispose();
        }
      });
      renderer.dispose();
      // Browsers cap live contexts, so release this one now. A canvas still in the
      // page is being reused (React Strict Mode) and needs its context.
      if (!canvas.isConnected) renderer.forceContextLoss();
    },
  };
}
