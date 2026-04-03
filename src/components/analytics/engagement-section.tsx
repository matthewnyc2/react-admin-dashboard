import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { loadAnalytics } from '@/data/load-analytics'

export function EngagementSection() {
  const { topPages, trafficSources } = loadAnalytics()

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Top Pages</CardTitle>
          <CardDescription>Most visited pages this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3.5">
            {topPages.map((page, i) => (
              <div key={page.page} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate font-mono">{page.page}</p>
                  <p className="text-xs text-muted-foreground">{page.unique.toLocaleString()} unique visitors</p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{page.views.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Traffic Sources</CardTitle>
          <CardDescription>Where your visitors come from</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trafficSources.map(source => (
              <div key={source.source} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{source.source}</span>
                  <span className="text-muted-foreground tabular-nums">{source.percentage}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${source.percentage}%`, backgroundColor: source.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
