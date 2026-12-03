import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { getProjectImageUrl } from "@/lib/projectImages";
import ProjectPreviewLink from "@/components/projects/ProjectPreviewLink";

const MAX_VISIBLE_TECHNOLOGIES = 4;

export default function ProjectCard({ project }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const imageUrl = getProjectImageUrl(project.cover_path);
  const showImage = imageUrl && failedUrl !== imageUrl;

  const technologies = project.technologies ?? [];
  const visibleTechnologies = technologies.slice(0, MAX_VISIBLE_TECHNOLOGIES);
  const hiddenCount = technologies.length - visibleTechnologies.length;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
      <div className="relative aspect-video overflow-hidden bg-muted">
        {showImage ? (
          <img
            src={imageUrl}
            alt={`Capa do projeto ${project.title}`}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => setFailedUrl(imageUrl)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="bg-brand relative flex h-full items-end p-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            />
            <span
              aria-hidden="true"
              className="relative font-mono text-lg font-semibold text-white/95"
            >
              {"</"}
              {project.title}
              {">"}
            </span>
            <span className="sr-only">Capa indisponível</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
          {project.title}
        </h2>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <ul
          aria-label="Tecnologias utilizadas"
          className="flex flex-wrap gap-1.5"
        >
          {visibleTechnologies.map((technology) => (
            <li
              key={technology}
              className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground"
            >
              {technology}
            </li>
          ))}

          {hiddenCount > 0 && (
            <li
              className="rounded-md px-1.5 py-0.5 font-mono text-[0.7rem] text-muted-foreground"
              title={technologies.slice(MAX_VISIBLE_TECHNOLOGIES).join(", ")}
            >
              +{hiddenCount}
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <Link
            to={`/projetos/${project.slug}`}
            aria-label={`Ver projeto: ${project.title}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-primary after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Ver projeto
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <ProjectPreviewLink
            url={project.preview_url}
            title={project.title}
            variant="compact"
            className="relative z-10"
          />
        </div>
      </div>
    </article>
  );
}
