import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { products } from '@/data/mock-data'

export function TopProducts() {
  const sorted = [...products].sort((a, b) => b.sales - a.sales).slice(0, 5)
  const maxSales = sorted[0]?.sales ?? 1

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Products</CardTitle>
        <span className="label-sm">By units sold</span>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sorted.map(product => (
            <div key={product.id} className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-[10px] font-semibold text-muted-foreground tracking-wider">
                {product.category.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <p className="text-sm font-semibold tabular-nums ml-2">{product.sales}</p>
                </div>
                <div className="mt-1.5 h-1 w-full rounded-full bg-muted">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(product.sales / maxSales) * 100}%`,
                      backgroundColor: 'var(--color-surface-tint)',
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
