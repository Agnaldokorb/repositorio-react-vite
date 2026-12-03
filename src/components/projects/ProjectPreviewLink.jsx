import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  // Botão principal, usado na página de detalhes.
  primary: 'btn-primary',
  // Versão discreta, usada dentro dos cartões.
  compact: cn(
    'inline-flex min-h-10 items-center justify-center gap-2',
    'rounded-full border border-border bg-background/60 px-4 py-2',
    'text-sm font-medium text-foreground',
    'transition-colors hover:border-primary/40 hover:bg-secondary hover:text-secondary-foreground',
    'focus-visible:outline-2 focus-visible:outline-offset-4',
    'focus-visible:outline-ring',
  ),
}

export default function ProjectPreviewLink({
  url,
  title,
  className,
  variant = 'primary',
}) {
  if (typeof url !== 'string' || !url.trim()) return null

  let previewUrl

  try {
    previewUrl = new URL(url.trim())
  } catch {
    return null
  }

  if (
    previewUrl.protocol !== 'https:' ||
    previewUrl.username ||
    previewUrl.password
  ) {
    return null
  }

  const compact = variant === 'compact'

  return (
    <a
      href={previewUrl.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver projeto online: ${title} (abre em nova aba)`}
      className={cn(variants[variant] ?? variants.primary, className)}
    >
      {compact ? 'Online' : 'Ver projeto online'}
      <ExternalLink
        className={compact ? 'size-3.5 shrink-0' : 'size-4 shrink-0'}
        aria-hidden="true"
      />
    </a>
  )
}
