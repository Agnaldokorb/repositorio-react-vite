import { Code2 } from "lucide-react";

export default function MinhaImagem() {
  const imagePath = "https://avatars.githubusercontent.com/u/103047820?v=4";

  return (
    <div className="relative mx-auto w-full max-w-64 sm:max-w-72 lg:max-w-sm">
      {/* Halo com o gradiente da marca */}
      <div
        aria-hidden="true"
        className="bg-brand absolute -inset-4 rounded-[2.5rem] opacity-30 blur-2xl"
      />

      <div className="bg-brand relative rounded-[2rem] p-[3px] shadow-2xl shadow-primary/20">
        <div className="aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-card">
          <img
            src={imagePath}
            alt="Agnaldo Korb"
            width={460}
            height={460}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Selo flutuante */}
      <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-lg backdrop-blur-md sm:-left-8">
        <span className="bg-brand flex size-9 items-center justify-center rounded-xl text-white">
          <Code2 className="size-4" aria-hidden="true" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold">React + Vite</span>
          <span className="font-mono text-[0.7rem] text-muted-foreground">
            front-end moderno
          </span>
        </span>
      </div>
    </div>
  );
}
