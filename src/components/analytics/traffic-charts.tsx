import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { loadAnalytics } from '@/data/load-analytics'
import { useTheme } from '@/context/theme-context'

export function TrafficCharts() {
  const { theme } = useTheme()
  const { analytics } = loadAnalytics()
  const isDark = theme === 'dark'
  const gridColor = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'
  const textColor = isDark ? '#928f99' : '#76757e'
  const barColor = isDark ? '#a8c8ff' : '#005ac2'
  const lineColor = isDark ? '#ffb1c8' : '#8c4a60'
  const tooltipBg = isDark ? '#1e1d23' : '#ffffff'

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Visitors This Week</CardTitle>
          <CardDescription>Daily visitor count</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: textColor, fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: textColor, fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: 'none', borderRadius: '10px', fontSize: '13px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }} />
                <Bar dataKey="visitors" fill={barColor} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Bounce Rate</CardTitle>
          <CardDescription>Weekly bounce rate trend</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: textColor, fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: textColor, fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: 'none', borderRadius: '10px', fontSize: '13px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }} formatter={(value) => [`${value}%`, 'Bounce Rate']} />
                <Line type="monotone" dataKey="bounceRate" stroke={lineColor} strokeWidth={2} dot={{ fill: lineColor, r: 3.5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
