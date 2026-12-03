import { GraduationCap } from "lucide-react";
import { useCourses } from "@/hooks/useCourses";
import CourseCard from "@/components/education/CourseCard";

export default function Education() {
  const { courses, loading, error } = useCourses();

  const inProgress = courses.filter(
    (course) => course.status === "in_progress",
  );

  const completed = courses.filter((course) => course.status === "completed");

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow mb-4">
          <GraduationCap className="size-4" aria-hidden="true" />
          Trajetória
        </p>

        <h1 className="text-4xl font-bold tracking-tighter md:text-6xl">
          Formação
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Minha trajetória de aprendizado, os cursos que concluí e os
          conhecimentos que sigo desenvolvendo.
        </p>
      </header>

      {loading ? (
        <p role="status" className="text-muted-foreground">
          Carregando formação...
        </p>
      ) : error ? (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      ) : courses.length === 0 ? (
        <p className="text-muted-foreground">
          Minha formação será publicada em breve.
        </p>
      ) : (
        <div className="space-y-14">
          <section aria-labelledby="education-in-progress">
            <h2
              id="education-in-progress"
              className="mb-6 flex items-center gap-3 text-2xl font-semibold tracking-tight before:size-2 before:rounded-full before:bg-brand-cyan before:content-['']"
            >
              Em formação
            </h2>

            {inProgress.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {inProgress.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Nenhuma formação em andamento publicada no momento.
              </p>
            )}
          </section>

          <section aria-labelledby="education-completed">
            <h2
              id="education-completed"
              className="mb-6 flex items-center gap-3 text-2xl font-semibold tracking-tight before:size-2 before:rounded-full before:bg-brand-cyan before:content-['']"
            >
              Concluídos
            </h2>

            {completed.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {completed.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Nenhum curso concluído publicado no momento.
              </p>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
