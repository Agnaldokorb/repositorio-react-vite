// Fundo decorativo: grade sutil + brilhos com as cores da marca.
// Puramente visual e estático, por isso não interfere em movimento reduzido.
export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden bg-background"
    >
      {/* Grade */}
      <div
        className="absolute inset-0 opacity-[0.5] dark:opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      {/* Brilhos */}
      <div className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-brand-indigo/20 blur-[120px] dark:bg-brand-indigo/25" />
      <div className="absolute top-40 left-[-15%] size-[28rem] rounded-full bg-brand-cyan/15 blur-[120px] dark:bg-brand-cyan/10" />
    </div>
  );
}
