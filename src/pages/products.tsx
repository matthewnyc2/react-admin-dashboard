import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { products } from '@/data/mock-data'
import { Plus, Package } from 'lucide-react'

export function ProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your product catalog</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(product => (
          <Card key={product.id} className="overflow-hidden">
            <div className="flex h-32 items-center justify-center bg-muted/50">
              <Package className="h-10 w-10 text-muted-foreground/30" />
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{product.name}</CardTitle>
                  <CardDescription>{product.category}</CardDescription>
                </div>
                <p className="text-lg font-bold tabular-nums">${product.price}</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">
                    Stock: <span className="font-medium text-foreground tabular-nums">{product.stock}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Sales: <span className="font-medium text-foreground tabular-nums">{product.sales}</span>
                  </span>
                </div>
                <Badge variant={product.stock < 20 ? 'danger' : product.stock < 50 ? 'warning' : 'success'}>
                  {product.stock < 20 ? 'Low' : product.stock < 50 ? 'Medium' : 'In Stock'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
