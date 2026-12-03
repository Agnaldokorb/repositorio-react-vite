import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { useProjects } from "@/hooks/useProjects";
import MinhaImagem from "@/components/layout/minhaImagem";

const stack = ["React", "JavaScript", "Tailwind CSS", "Supabase", "Vite"];

export default function Home() {
  const { projects, loading, error } = useProjects();

  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);

  return (
    <main>
      {/* Apresentação */}
      <section aria-labelledby="intro-title">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-28 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 py-1 pr-3 pl-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              <span className="bg-brand inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold text-white">
                <Sparkles className="size-3" aria-hidden="true" />
                Olá!
              </span>
              <span>Eu sou Agnaldo Korb</span>
            </p>

            <h1
              id="intro-title"
              className="max-w-2xl text-4xl leading-[1.05] font-bold tracking-tighter sm:text-5xl lg:text-[4rem]"
            >
              Transformo ideias em{" "}
              <span className="text-brand">aplicações web</span> modernas.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Desenvolvo sites e sistemas responsivos, rápidos e acessíveis.
              Aqui eu mostro o que estou construindo, compartilho aprendizados
              e abro espaço para novas conexões.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/projetos" className="btn-primary group">
                Conhecer projetos
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link to="/contato" className="btn-outline">
                Entrar em contato
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <ul
              aria-label="Tecnologias que utilizo"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-muted-foreground"
            >
              {stack.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-brand-cyan"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Identidade visual */}
          <MinhaImagem />
        </div>
      </section>

      {/* Projetos em destaque */}
      <section
        aria-labelledby="projects-title"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16"
      >
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="eyebrow">Do planejamento à prática</p>

            <h2
              id="projects-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Projetos em destaque
            </h2>
          </div>

          <Link
            to="/projetos"
            className="group inline-flex min-h-11 items-center gap-2 self-start rounded-lg text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:self-auto"
          >
            Ver todos os projetos
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ProjectsGrid
          projects={featuredProjects}
          loading={loading}
          error={error}
          emptyMessage="Novos destaques serão publicados em breve."
        />
      </section>

      {/* Convite para contato */}
      <section
        aria-labelledby="contact-title"
        className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 md:pb-28"
      >
        <div className="bg-brand relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl shadow-primary/25 sm:p-12">
          {/* Textura */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "22px 22px",
              maskImage: "linear-gradient(to left, black, transparent 70%)",
              WebkitMaskImage:
                "linear-gradient(to left, black, transparent 70%)",
            }}
          />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-lg space-y-3">
              <h2
                id="contact-title"
                className="text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Vamos trocar uma ideia?
              </h2>

              <p className="leading-relaxed text-white/85">
                Se algum projeto chamou sua atenção ou você quer conversar
                sobre uma ideia, entre em contato.
              </p>
            </div>

            <Link
              to="/contato"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[oklch(0.3_0.12_265)] shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Falar comigo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
