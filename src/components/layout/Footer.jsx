import { NavLink } from "react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Logo from "@/components/layout/Logo";
import novoCodeLight from "@/assets/img/novocode/novocode-preto.png";
import novoCodeDark from "@/assets/img/novocode/novocode-branco.png";

const navigation = [
  { to: "/", label: "Início" },
  { to: "/projetos", label: "Projetos" },
  { to: "/formacao", label: "Formação" },
  { to: "/contato", label: "Contato" },
];

const socials = [
  {
    href: "https://github.com/Agnaldokorb",
    label: "GitHub",
    icon: FaGithub,
    external: true,
  },
  {
    href: "mailto:contato@agnaldo.dev.br",
    label: "contato@agnaldo.dev.br",
    icon: Mail,
    external: false,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-12">
          {/* Identidade */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo />

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Um espaço para compartilhar meus projetos, minha trajetória e o
              que estou construindo.
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h2 className="eyebrow mb-3 text-muted-foreground">Explore</h2>

            <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-1">
              {navigation.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === "/"}
                    className={({ isActive }) =>
                      [
                        "inline-flex min-h-10 items-center rounded-md",
                        "text-sm transition-colors",
                        "focus-visible:outline-2",
                        "focus-visible:outline-offset-4",
                        "focus-visible:outline-ring",
                        isActive
                          ? "font-medium text-primary"
                          : "text-muted-foreground hover:text-foreground",
                      ].join(" ")
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h2 className="eyebrow mb-3 text-muted-foreground">Contato</h2>

            <ul className="space-y-1">
              {socials.map(({ href, label, icon: Icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="group inline-flex min-h-10 items-center gap-2.5 rounded-md text-sm break-all text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {label}
                    {external && (
                      <>
                        <ArrowUpRight
                          className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                        <span className="sr-only"> — abre em uma nova aba</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Faixa inferior */}
        <div className="flex flex-col gap-4 border-t border-border py-6 pr-16 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <p>© {year} Agnaldo Korb. Todos os direitos reservados.</p>

          <div className="flex flex-wrap items-center gap-3">
            <p>Feito com atenção aos detalhes.</p>

            {/* Logo para tema claro */}
            <img
              src={novoCodeLight}
              alt="NovoCode Tecnologia"
              loading="lazy"
              decoding="async"
              className="block h-auto w-20 shrink-0 object-contain opacity-80 sm:w-24 dark:hidden"
            />

            {/* Logo para tema escuro */}
            <img
              src={novoCodeDark}
              alt="NovoCode Tecnologia"
              loading="lazy"
              decoding="async"
              className="hidden h-auto w-20 shrink-0 object-contain opacity-80 sm:w-24 dark:block"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
