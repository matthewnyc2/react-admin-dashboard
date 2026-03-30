import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'ghost' | 'outline' | 'destructive'
  size?: 'sm' | 'md' | 'lg' | 'icon'
}

const variantStyles = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  ghost: 'hover:bg-muted hover:text-accent-foreground',
  outline: 'bg-card shadow-[0_0_0_1px_var(--color-ghost)] hover:bg-muted hover:text-accent-foreground',
  destructive: 'bg-destructive text-white hover:bg-destructive/90',
}

const sizeStyles = {
  sm: 'h-8 rounded-lg px-3 text-xs',
  md: 'h-9 rounded-lg px-4 py-2 text-sm',
  lg: 'h-10 rounded-lg px-6 text-sm',
  icon: 'h-9 w-9 rounded-lg',
}

export function Button({ variant = 'default', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
