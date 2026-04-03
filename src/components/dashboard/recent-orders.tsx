import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { loadOrders } from '@/data/load-orders'
import type { OrderStatus } from '@/data/types'

const statusVariant: Record<OrderStatus, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  completed: 'success',
  processing: 'info',
  shipped: 'warning',
  cancelled: 'danger',
  pending: 'default',
}

export function RecentOrders() {
  const recentOrders = loadOrders()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
        <CardDescription>Latest transactions from your store</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="pb-3 label-sm">Order</th>
                <th className="pb-3 label-sm">Customer</th>
                <th className="pb-3 label-sm hidden md:table-cell">Product</th>
                <th className="pb-3 label-sm text-right">Amount</th>
                <th className="pb-3 label-sm text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-muted/40 transition-colors">
                  <td className="py-2.5 font-mono text-xs text-muted-foreground">{order.id}</td>
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <Avatar
                        initials={order.customer.split(' ').map(n => n[0]).join('')}
                        className="h-7 w-7 text-[10px]"
                      />
                      <div>
                        <p className="font-medium text-sm">{order.customer}</p>
                        <p className="text-xs text-muted-foreground hidden sm:block">{order.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 text-muted-foreground hidden md:table-cell">{order.product}</td>
                  <td className="py-2.5 text-right font-medium">\${order.amount.toLocaleString()}</td>
                  <td className="py-2.5 text-center">
                    <Badge variant={statusVariant[order.status]}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
