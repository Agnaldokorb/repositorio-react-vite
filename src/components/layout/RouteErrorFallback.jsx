import { Button } from "@/components/ui/button";

function reloadPage() {
  window.location.reload();
}

export default function RouteErrorFallback({ onReload = reloadPage }) {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-6 py-24">
      <h1 className="text-4xl font-bold">Não foi possível abrir esta página</h1>

      <p role="alert" className="text-muted-foreground">
        O site pode ter sido atualizado enquanto estava aberto. Recarregue a
        página para continuar.
      </p>

      <Button type="button" size="lg" onClick={onReload}>
        Recarregar página
      </Button>
    </main>
  );
}
