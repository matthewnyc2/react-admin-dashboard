import { cn } from '@/lib/utils'

interface AvatarProps {
  initials: string
  className?: string
}

const colors = [
  'bg-blue-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500',
  'bg-rose-500', 'bg-cyan-500', 'bg-pink-500', 'bg-indigo-500',
]

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash)
}

export function Avatar({ initials, className }: AvatarProps) {
  const colorIndex = hashString(initials) % colors.length
  return (
    <div
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-white',
        colors[colorIndex],
        className,
      )}
    >
      {initials}
    </div>
  )
}
