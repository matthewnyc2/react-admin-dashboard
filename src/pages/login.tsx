import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTheme } from '@/context/theme-context'
import { Moon, Sun } from 'lucide-react'

export function LoginPage() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      navigate('/')
    }, 800)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg bg-card hover:bg-muted transition-colors cursor-pointer shadow-sm"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-xl mb-3">
            A
          </div>
          <h1 className="text-xl font-bold tracking-tight">AdminVue</h1>
          <p className="text-sm text-muted-foreground">Enterprise Dashboard</p>
        </div>

        <Card className="shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <CardHeader className="text-center">
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>Sign in to your account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="email"
                label="Email"
                type="email"
                placeholder="admin@example.com"
                defaultValue="admin@example.com"
              />
              <Input
                id="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                defaultValue="password123"
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="h-3.5 w-3.5 rounded accent-primary" />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <a href="#" className="font-medium hover:underline" style={{ color: 'var(--color-surface-tint)' }}>
                  Forgot password?
                </a>
              </div>

              <Button className="w-full" disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>

            <div className="mt-4 text-center text-xs text-muted-foreground">
              Demo credentials are pre-filled. Just click Sign In.
            </div>
          </CardContent>
        </Card>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Built with React, TypeScript, and Tailwind CSS
        </p>
      </div>
    </div>
  )
}
