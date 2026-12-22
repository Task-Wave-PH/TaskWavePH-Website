"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { waveOffice } from "../content";
import { useTeamSelection } from "../team-selection";
import {
  createWaveOffice,
  type OfficeCharacter,
  type WaveOfficeHandle,
} from "./scene";

const controlClass =
  "grid size-11 place-items-center rounded-xl bg-white text-[#0A1D3B] shadow-lg transition-colors hover:bg-[#E3ECFA]";

/** Interactive 3D office. Calls `onUnavailable` when WebGL cannot start. */
export default function WaveOffice3D({
  onUnavailable,
}: {
  onUnavailable(): void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const handle = useRef<WaveOfficeHandle | null>(null);
  const [selected, setSelected] = useState<OfficeCharacter | null>(null);
  const { selected: teamSelected, select } = useTeamSelection();
  const lastTeamSelected = useRef(teamSelected);
  const selectRef = useRef(select);
  const unavailable = useRef(onUnavailable);
  useEffect(() => {
    selectRef.current = select;
    unavailable.current = onUnavailable;
  }, [select, onUnavailable]);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let office: WaveOfficeHandle;
    try {
      office = createWaveOffice(node, {
        reducedShadows:
          window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4,
        getBubble: () => bubble.current,
        onSelect: (id) => {
          const character = id ? office.character(id) : null;
          setSelected(character);
          if (character) selectRef.current(character.id);
        },
        onActivity: (id) => setSelected(office.character(id)),
      });
    } catch {
      unavailable.current();
      return;
    }
    handle.current = office;
    return () => {
      handle.current = null;
      office.dispose();
    };
  }, []);

  // Follow choices made in Meet the team, but not the page's default agent.
  useEffect(() => {
    if (lastTeamSelected.current === teamSelected) return;
    lastTeamSelected.current = teamSelected;
    handle.current?.select(teamSelected);
  }, [teamSelected]);

  return (
    <div className="relative z-10 mt-5 h-[420px] sm:h-[560px]">
      <canvas
        ref={canvas}
        role="img"
        aria-label={waveOffice.canvasLabel}
        className="block size-full cursor-grab touch-pan-y rounded-2xl bg-[#0B1730]"
      />
      <div
        ref={bubble}
        data-testid="office-bubble"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0"
        style={{ visibility: "hidden" }}
      >
        {selected ? (
          <div className="absolute bottom-full left-0 mb-2.5 w-[230px] -translate-x-1/2 rounded-2xl bg-white p-3.5 text-left text-[13px] leading-snug text-[#0A1D3B] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
            <p className="flex items-center gap-2 font-semibold">
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{
                  background: selected.human ? "#FFB23E" : "#22C55E",
                }}
              />
              {selected.name}
            </p>
            <p className="text-xs text-[#475572]">
              {selected.human ? "Wavemaker (human)" : "AI agent"} ·{" "}
              {selected.role}
            </p>
            <p className="mt-1.5">{selected.act}</p>
          </div>
        ) : null}
      </div>
      <div className="absolute top-3 right-3 flex flex-col gap-2">
        <button
          type="button"
          aria-label="Zoom in"
          className={controlClass}
          onClick={() => handle.current?.zoomBy(0.8)}
        >
          <Plus aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          className={controlClass}
          onClick={() => handle.current?.zoomBy(1.25)}
        >
          <Minus aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Reset view"
          className={controlClass}
          onClick={() => handle.current?.reset()}
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </button>
      </div>
      <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold">
        {waveOffice.hint}
      </p>
    </div>
  );
}
