import { cn } from '@/lib/utils'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
  children: React.ReactNode
  className?: string
}

const variantStyles = {
  default: 'bg-muted text-muted-foreground',
  success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400',
  warning: 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400',
  danger: 'bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-400',
  info: 'bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-400',
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
