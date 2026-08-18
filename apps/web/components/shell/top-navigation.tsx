import Link from "next/link";

export function TopNavigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="AvioBus home"
        >
          <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[var(--color-text-primary)]">
            AVIOBUS
          </span>

          <span className="h-px w-6 bg-[var(--color-border)] transition-all duration-300 group-hover:w-10 group-hover:bg-[var(--color-accent)]" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-8"
        >
          <Link
            href="#explore"
            className="type-label transition-colors duration-200 hover:text-[var(--color-text-primary)]"
          >
            Explore
          </Link>

          <Link
            href="#aircraft"
            className="type-label transition-colors duration-200 hover:text-[var(--color-text-primary)]"
          >
            Aircraft
          </Link>
        </nav>
      </div>
    </header>
  );
}
