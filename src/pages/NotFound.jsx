import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-24">
      <p className="text-brand font-mono text-7xl font-bold tracking-tighter md:text-8xl">
        404
      </p>

      <h1 className="text-4xl font-bold tracking-tight">Página não encontrada</h1>

      <p className="text-muted-foreground">
        O endereço acessado não existe.
      </p>

      <Link to="/" className="btn-outline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Voltar ao início
      </Link>
    </main>
  )
}
