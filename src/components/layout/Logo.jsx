import { Link } from "react-router";

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label="Agnaldo Korb — página inicial"
      className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <span
        aria-hidden="true"
        className="bg-brand relative flex size-10 shrink-0 items-center justify-center rounded-xl text-[0.95rem] font-black tracking-tighter text-white shadow-[0_6px_16px_-6px] shadow-primary/60 transition-transform duration-300 group-hover:-rotate-6"
      >
        <span>AK</span>
        <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-background bg-brand-cyan" />
      </span>

      <span className="flex flex-col leading-tight">
        <span className="text-base font-semibold tracking-tight">
          Agnaldo Korb
        </span>

        <span className="font-mono text-[0.7rem] text-muted-foreground">
          desenvolvedor web
        </span>
      </span>
    </Link>
  );
}
