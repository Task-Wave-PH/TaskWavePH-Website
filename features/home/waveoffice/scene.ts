import * as THREE from "three";
import { buildWaveOffice } from "./scene-core.js";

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
    r: THREE.WebGLRenderer;
    ro: ResizeObserver;
    io: IntersectionObserver;
    off: (() => void)[];
    view: { th: number; ph: number; rad: number; auto: boolean };
    place(): void;
    raf: number;
  };
  scene: THREE.Scene;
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
  const built = buildWaveOffice(THREE, canvas, {
    ...options,
    logoSrc: OFFICE_LOGO_SRC,
  }) as Built;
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
      cancelAnimationFrame(g.raf);
      g.ro.disconnect();
      g.io.disconnect();
      g.off.forEach((remove) => remove());
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : mesh.material
            ? [mesh.material]
            : [];
        for (const material of materials) {
          for (const value of Object.values(material))
            if (value instanceof THREE.Texture) value.dispose();
          material.dispose();
        }
      });
      g.r.dispose();
    },
  };
}
