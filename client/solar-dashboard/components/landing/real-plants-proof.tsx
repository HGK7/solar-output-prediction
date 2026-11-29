"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PALETTE,
  REFERENCE_SITES,
  type ReferenceSite,
} from "@/context/zenith-preferences-context";

function coordLabel(lat: number, lon: number) {
  return `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? "E" : "W"}`;
}

const kwh = (v: number) => `${Math.round(v).toLocaleString()} kWh/yr`;

/** Per-plant tones from the locked brand palette (amber, zinc, prussian, terracotta). */
const PLANT_TONES = [
  {
    idle: "bg-[#FEFDFB] hover:bg-[#F3F1EC]",
    selected: "bg-[#F59E0B] text-[#18181B]",
    subSelected: "text-[#18181B]/80",
  },
  {
    idle: "bg-[#F3F1EC] hover:bg-[#E6E3DC]/60",
    selected: "bg-[#18181B] text-[#FAF8F5]",
    subSelected: "text-[#F59E0B]",
  },
  {
    idle: "bg-[#FEFDFB] hover:bg-[#F3F1EC]",
    selected: "bg-[#0B2236] text-[#FAF8F5]",
    subSelected: "text-[#F59E0B]",
  },
  {
    idle: "bg-[#F3F1EC] hover:bg-[#E6E3DC]/60",
    selected: "bg-[#D97706] text-[#18181B]",
    subSelected: "text-[#18181B]/75",
  },
] as const;

/** Landing proof: Zenith's yearly estimate for documented plants next to the operator's published figure. */
export function RealPlantsProof({ onRunPlant }: { onRunPlant: (site: ReferenceSite) => void }) {
  const [selectedId, setSelectedId] = useState(REFERENCE_SITES[0].id);
  const [grown, setGrown] = useState(false);
  const site = REFERENCE_SITES.find((s) => s.id === selectedId) ?? REFERENCE_SITES[0];
  const b = site.benchmark;
  const reported = b.reportedAnnualKwh;
  const scaleMax = Math.max(b.zenithAnnualKwh, reported ?? 0);
  const diffPct = reported != null ? ((b.zenithAnnualKwh - reported) / reported) * 100 : null;
  const documentedFacts = [
    ...b.facts.filter((f) => f.documented).slice(0, 2),
    { label: "\u00a0", value: "\u00a0", documented: true },
    { label: "\u00a0", value: "\u00a0", documented: true },
  ].slice(0, 2);

  useEffect(() => {
    const id = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(id);
  }, [selectedId]);

  const select = (id: string) => {
    if (id === selectedId) return;
    setGrown(false);
    setSelectedId(id);
  };

  const bar = (value: number, tone: string) => (
    <div className={`h-2 w-full shrink-0 ${PALETTE.well}`}>
      <div
        className={`h-full ${tone} transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none`}
        style={{ width: grown ? `${(value / scaleMax) * 100}%` : "0%" }}
      />
    </div>
  );

  return (
    <div
      className={`flex h-full min-h-0 flex-col border border-l-0 ${PALETTE.rule} ${PALETTE.plane} lg:border-y-0 lg:border-r-0`}
    >
      {/* Extra top inset so the card does not sit flush under the sticky nav. */}
      <div className="shrink-0 space-y-1.5 px-5 pt-8 pb-3 sm:px-6 sm:pt-9">
        <h2 className="font-editorial text-xl font-medium tracking-tight sm:text-2xl">
          Checked against real plants
        </h2>
        <p className={`text-xs leading-snug sm:text-sm ${PALETTE.subInk}`}>
          Yearly estimate next to what the operators published.
        </p>
      </div>

      <div
        role="group"
        aria-label="Choose a plant"
        className={`grid shrink-0 grid-cols-2 border-y text-left text-[11px] sm:text-xs ${PALETTE.rule}`}
      >
        {REFERENCE_SITES.map((s, i) => {
          const tone = PLANT_TONES[i % PLANT_TONES.length];
          const on = s.id === selectedId;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() => select(s.id)}
              className={`px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F59E0B] sm:px-4 sm:py-2.5 ${
                i >= 2 ? `border-t ${PALETTE.rule}` : ""
              } ${i % 2 === 0 ? `border-r ${PALETTE.rule}` : ""} ${
                on ? tone.selected : `${tone.idle} ${PALETTE.ink}`
              }`}
            >
              <span className="block truncate font-semibold">{s.name}</span>
              <span
                className={`block truncate text-[10px] sm:text-[11px] ${
                  on ? tone.subSelected : PALETTE.subInk
                }`}
              >
                {s.locationLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* All auto rows — no 1fr cavern that parks the CTA at the bottom. */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden px-5 py-3 sm:gap-3 sm:px-6 sm:py-3.5">
        <div className={`shrink-0 truncate font-mono-tech text-[10px] leading-none sm:text-[11px] ${PALETTE.subInk}`}>
          {coordLabel(site.lat, site.lon)} · {site.systemCapacityKw.toLocaleString()} kW · since{" "}
          {b.commissioned}
        </div>

        <div className="shrink-0 space-y-2" aria-live="polite">
          <div className="space-y-1">
            <div className="flex h-3.5 items-baseline justify-between gap-3 text-[11px] sm:text-xs">
              <span className="shrink-0 font-medium">Published by the operator</span>
              <span className="truncate font-mono-tech font-bold tabular-nums">
                {reported != null ? kwh(reported) : "Not published"}
              </span>
            </div>
            {bar(reported ?? 0, "bg-[#18181B]")}
          </div>
          <div className="space-y-1">
            <div className="flex h-3.5 items-baseline justify-between gap-3 text-[11px] sm:text-xs">
              <span className="shrink-0 font-medium">Zenith estimate</span>
              <span className="truncate font-mono-tech font-bold tabular-nums">
                {kwh(b.zenithAnnualKwh)}
              </span>
            </div>
            {bar(b.zenithAnnualKwh, "bg-[#F59E0B]")}
          </div>
        </div>

        <p className="min-h-[1.25rem] shrink-0 overflow-hidden text-xs leading-snug [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:1] sm:text-sm">
          {diffPct !== null ? (
            <>
              Zenith is{" "}
              <span className="font-mono-tech font-bold tabular-nums">
                {Math.abs(diffPct).toFixed(1)}% {diffPct >= 0 ? "above" : "below"}
              </span>{" "}
              the published yearly output.
            </>
          ) : (
            b.reportedLabel
          )}
        </p>

        <dl
          className={`shrink-0 divide-y overflow-hidden border-y text-[11px] sm:text-xs ${PALETTE.rule} ${PALETTE.divide}`}
        >
          {documentedFacts.map((f, i) => (
            <div key={`${f.label}-${i}`} className="flex h-7 items-center justify-between gap-3">
              <dt className={`shrink-0 truncate ${PALETTE.subInk}`}>{f.label}</dt>
              <dd className="min-w-0 truncate text-right font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <p
          className={`min-h-[1.125rem] shrink-0 overflow-hidden text-[11px] leading-snug [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:1] ${PALETTE.subInk}`}
        >
          {b.notes}
        </p>

        {/* Fixed footprint: full-width CTA + one-line sources so plant swaps never resize the button. */}
        <div className="mt-2 w-full min-w-0 shrink-0 space-y-2">
          <button
            type="button"
            onClick={() => onRunPlant(site)}
            className="flex w-full min-w-0 items-center justify-between bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D97706]"
          >
            <span>Run this plant in the planner</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </button>
          <div
            className={`grid h-5 w-full min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 text-[10px] sm:text-[11px] ${PALETTE.subInk}`}
          >
            <span className="shrink-0">Sources:</span>
            <div className="flex min-w-0 items-center gap-x-3 overflow-hidden">
              {b.sources.slice(0, 2).map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 max-w-[50%] items-center gap-0.5 truncate underline underline-offset-2 hover:text-[#18181B]"
                >
                  <span className="truncate">{src.label}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
