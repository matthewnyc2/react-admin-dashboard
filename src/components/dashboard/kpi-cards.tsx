import { Card } from '@/components/ui/card'
import { kpiCards } from '@/data/mock-data'
import { DollarSign, Users, ShoppingCart, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  'dollar-sign': DollarSign,
  'users': Users,
  'shopping-cart': ShoppingCart,
  'trending-up': TrendingUp,
}

const accentColors = [
  'var(--color-chart-1)',
  'var(--color-chart-3)',
  'var(--color-chart-2)',
  'var(--color-chart-4)',
]

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpiCards.map((card, i) => {
        const Icon = iconMap[card.icon] || TrendingUp
        const isPositive = card.change >= 0

        return (
          <Card key={card.title} className="relative overflow-hidden p-6">
            {/* 2px vertical accent bar */}
            <div
              className="absolute left-0 top-4 bottom-4 w-[2px] rounded-full"
              style={{ backgroundColor: accentColors[i % accentColors.length] }}
            />

            <div className="flex items-center justify-between">
              <span className="label-sm">{card.title}</span>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ backgroundColor: `color-mix(in srgb, ${accentColors[i % accentColors.length]} 10%, transparent)` }}
              >
                <Icon className="h-4 w-4" style={{ color: accentColors[i % accentColors.length] }} />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold tracking-tight">{card.value}</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs">
                <span
                  className={cn(
                    'inline-flex items-center gap-0.5 font-semibold rounded-full px-1.5 py-0.5',
                    isPositive
                      ? 'text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-400/10'
                      : 'text-red-700 bg-red-50 dark:text-red-400 dark:bg-red-400/10',
                  )}
                >
                  {isPositive ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {Math.abs(card.change)}%
                </span>
                <span className="text-muted-foreground">{card.description}</span>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
