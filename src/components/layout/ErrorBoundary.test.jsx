import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorBoundary from "./ErrorBoundary";
import RouteErrorFallback from "./RouteErrorFallback";

function Broken() {
  throw new Error("Falha ao carregar o módulo");
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("mostra os filhos quando não há erro", () => {
    render(
      <ErrorBoundary fallback={<p>Erro</p>}>
        <p>Conteúdo</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
    expect(screen.queryByText("Erro")).not.toBeInTheDocument();
  });

  it("mostra o fallback e avisa onError quando um filho falha", () => {
    const onError = vi.fn();

    render(
      <ErrorBoundary fallback={<p>Erro</p>} onError={onError}>
        <Broken />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Erro")).toBeInTheDocument();
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("não mostra nada quando não há fallback", () => {
    const { container } = render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("volta a mostrar os filhos quando a resetKey muda", () => {
    const { rerender } = render(
      <ErrorBoundary resetKey="/projetos" fallback={<p>Erro</p>}>
        <Broken />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Erro")).toBeInTheDocument();

    rerender(
      <ErrorBoundary resetKey="/contato" fallback={<p>Erro</p>}>
        <p>Nova página</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText("Nova página")).toBeInTheDocument();
    expect(screen.queryByText("Erro")).not.toBeInTheDocument();
  });

  it("recarrega a página pelo botão do fallback das rotas", async () => {
    const user = userEvent.setup();
    const onReload = vi.fn();

    render(
      <ErrorBoundary fallback={<RouteErrorFallback onReload={onReload} />}>
        <Broken />
      </ErrorBoundary>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Não foi possível abrir esta página",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Recarregue a página");

    await user.click(screen.getByRole("button", { name: "Recarregar página" }));

    expect(onReload).toHaveBeenCalledTimes(1);
  });
});
