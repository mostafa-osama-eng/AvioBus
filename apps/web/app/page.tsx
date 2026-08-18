import { AircraftExperience } from "@/components/aircraft/scene/aircraft-experience";
import { AvioShell } from "@/components/shell/avio-shell";

export default function Home() {
  return (
    <AvioShell>
      <section
        id="explore"
        className="relative flex min-h-screen items-center px-6 pt-20 lg:px-12"
      >
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-accent)]" />

              <span className="type-label text-[var(--color-accent)]">
                Aircraft information space
              </span>
            </div>

            <h1 className="type-display max-w-5xl">
              Explore the systems
              <br />
              behind flight.
            </h1>

            <p className="type-body mt-10 max-w-xl text-lg">
              Understand how aircraft systems connect, interact, and support
              flight through an interactive engineering environment.
            </p>

            <div className="mt-10 flex items-center gap-6">
              <button
                type="button"
                className="group flex items-center gap-4 border border-[var(--color-border-active)] bg-[var(--color-accent-soft)] px-5 py-3 text-sm font-medium transition-all duration-300 hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)]"
              >
                Begin exploring

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <span className="type-technical text-[var(--color-text-muted)]">
                A320 · KNOWLEDGE PLATFORM
              </span>
            </div>
          </div>

          <div
            id="aircraft"
            className="relative h-[460px] w-full overflow-hidden"
          >
            <AircraftExperience />

            <div className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2">
              <span className="type-label text-[var(--color-text-muted)]">
                3D ENGINE TEST
              </span>
            </div>
          </div>
        </div>
      </section>
    </AvioShell>
  );
}
