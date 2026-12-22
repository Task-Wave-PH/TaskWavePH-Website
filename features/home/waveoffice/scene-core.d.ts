import type { WebGLRenderer } from "three";

export function buildWaveOffice(
  T: object,
  canvas: HTMLCanvasElement,
  opts: {
    renderer: WebGLRenderer;
    isDisposed(): boolean;
    reducedShadows: boolean;
    logoSrc: string;
    getBubble(): HTMLElement | null;
    onSelect(id: string | null): void;
    onActivity(id: string): void;
  },
): unknown;
