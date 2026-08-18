export function AmbientField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(72,210,224,0.08),transparent_28rem)]" />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(170,210,220,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(170,210,220,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="absolute left-[8%] top-[32%] h-px w-[28%] bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />

      <div className="absolute right-[8%] top-[58%] h-px w-[22%] bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
    </div>
  );
}
