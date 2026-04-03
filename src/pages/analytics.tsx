import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { loadWeeklyStats } from '@/data/weekly-stats-store'
import { loadTopPages } from '@/data/top-pages-store'
import { loadTrafficSources } from '@/data/traffic-store'
import { useTheme } from '@/context/theme-context'

export function AnalyticsPage() {
  const [weekly] = useState(() => loadWeeklyStats())
  const [pages] = useState(() => loadTopPages())
  const [traffic] = useState(() => loadTrafficSources())
  const { theme } = useTheme()
  const dark = theme === 'dark'
  const grid = dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'
  const text = dark ? '#928f99' : '#76757e'
  const barFill = dark ? '#a8c8ff' : '#005ac2'
  const lineStroke = dark ? '#ffb1c8' : '#8c4a60'
  const tip = { backgroundColor: dark ? '#1e1d23' : '#ffffff', border: 'none', borderRadius: '10px', fontSize: '13px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }
  const ax = { tick: { fill: text, fontSize: 11 }, tickLine: false as const, axisLine: false as const }

  return (
    <div className="space-y-8">
      <div><h1 className="text-2xl font-bold tracking-tight">Analytics</h1><p className="text-sm text-muted-foreground mt-0.5">Website traffic and performance metrics</p></div>
      <section>
        <span className="label-sm mb-3 block">Traffic Overview</span>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Visitors This Week</CardTitle><CardDescription>Daily visitor count</CardDescription></CardHeader>
            <CardContent>
              <div className="h-[280px]"><ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weekly}>
                    <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
                    <XAxis dataKey="name" {...ax} /><YAxis {...ax} />
                    <Tooltip contentStyle={tip} />
                    <Bar dataKey="visitors" fill={barFill} radius={[4, 4, 0, 0]} />
                  </BarChart>
              </ResponsiveContainer></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Bounce Rate</CardTitle><CardDescription>Weekly bounce rate trend</CardDescription></CardHeader>
            <CardContent>
              <div className="h-[280px]"><ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weekly}>
                    <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
                    <XAxis dataKey="name" {...ax} /><YAxis {...ax} tickFormatter={v => `${v}%`} />
                    <Tooltip contentStyle={tip} formatter={(v) => [`${v}%`, 'Bounce Rate']} />
                    <Line type="monotone" dataKey="bounceRate" stroke={lineStroke} strokeWidth={2} dot={{ fill: lineStroke, r: 3.5 }} />
                  </LineChart>
              </ResponsiveContainer></div>
            </CardContent>
          </Card>
        </div>
      </section>
      <section>
        <span className="label-sm mb-3 block">Engagement</span>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Top Pages</CardTitle><CardDescription>Most visited pages this month</CardDescription></CardHeader>
            <CardContent>
              <div className="space-y-3.5">
                {pages.map((page, i) => (
                  <div key={page.page} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground">{i + 1}</span>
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
            <CardHeader><CardTitle>Traffic Sources</CardTitle><CardDescription>Where your visitors come from</CardDescription></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {traffic.map(source => (
                  <div key={source.source} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{source.source}</span>
                      <span className="text-muted-foreground tabular-nums">{source.percentage}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted">
                      <div className="h-full rounded-full transition-all" style={{ width: `${source.percentage}%`, backgroundColor: source.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
