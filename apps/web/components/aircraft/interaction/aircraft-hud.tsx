"use client";

import type { AircraftZoneId } from "@/lib/aircraft/types";
import { A320 } from "@/lib/aircraft/a320";
import { getModulesForZone } from "@/lib/knowledge/get-modules-for-zone";

type AircraftHudProps = {
  selectedZone: AircraftZoneId | null;
  onClose: () => void;
};

export function AircraftHud({
  selectedZone,
  onClose,
}: AircraftHudProps) {
  if (!selectedZone) {
    return (
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <div className="border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-5 py-3 backdrop-blur-md">
          <span className="type-technical text-[var(--color-text-muted)]">
            SELECT AN AIRCRAFT ZONE
          </span>
        </div>
      </div>
    );
  }

  const zone = A320.zones.find(
    (item) => item.id === selectedZone,
  );

  if (!zone) {
    return null;
  }

  const modules = getModulesForZone(selectedZone);

  return (
    <div className="absolute right-5 top-5 w-[min(360px,calc(100%-40px))]">
      <div className="border border-[var(--color-border-active)] bg-[var(--color-bg)]/90 p-5 shadow-2xl backdrop-blur-xl">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="type-label text-[var(--color-accent)]">
              AIRCRAFT ZONE
            </span>

            <h2 className="mt-2 text-xl font-medium">
              {zone.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            aria-label="Close aircraft zone"
          >
            ×
          </button>
        </div>

        <p className="text-sm leading-6 text-[var(--color-text-muted)]">
          {zone.description}
        </p>

        {modules.length > 0 && (
          <div className="mt-6 border-t border-[var(--color-border)] pt-5">
            <span className="type-label text-[var(--color-text-muted)]">
              KNOWLEDGE
            </span>

            <div className="mt-3 space-y-2">
              {modules.map((module) => (
                <button
                  key={module.id}
                  type="button"
                  className="group w-full border border-[var(--color-border)] p-3 text-left transition-all hover:border-[var(--color-border-active)] hover:bg-[var(--color-accent-soft)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium">
                      {module.title}
                    </span>

                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>

                  <p className="mt-1 text-xs leading-5 text-[var(--color-text-muted)]">
                    {module.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
