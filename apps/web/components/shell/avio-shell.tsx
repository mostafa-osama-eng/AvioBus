import type { ReactNode } from "react";
import { AmbientField } from "./ambient-field";
import { TopNavigation } from "./top-navigation";

interface AvioShellProps {
  children: ReactNode;
}

export function AvioShell({ children }: AvioShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      <AmbientField />

      <TopNavigation />

      <main className="relative z-10">{children}</main>
    </div>
  );
}
