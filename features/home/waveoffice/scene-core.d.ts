import type * as THREE from "three";

export function buildWaveOffice(
  T: typeof THREE,
  canvas: HTMLCanvasElement,
  opts: {
    reducedShadows: boolean;
    logoSrc: string;
    getBubble(): HTMLElement | null;
    onSelect(id: string | null): void;
    onActivity(id: string): void;
  },
): unknown;
