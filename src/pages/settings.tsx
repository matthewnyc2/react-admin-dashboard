import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTheme } from '@/context/theme-context'
import { Moon, Sun, Monitor } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SettingsPage() {
  const { theme, toggleTheme } = useTheme()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your account preferences</p>
      </div>

      {/* Profile */}
      <section>
        <span className="label-sm mb-3 block">Profile</span>
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your account details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="firstName" label="First Name" defaultValue="Matt" />
              <Input id="lastName" label="Last Name" defaultValue="Grant" />
            </div>
            <Input id="email" label="Email" type="email" defaultValue="matt@example.com" />
            <Input id="company" label="Company" defaultValue="AdminVue Inc." />
            <div className="flex justify-end pt-2">
              <Button onClick={handleSave}>
                {saved ? 'Saved!' : 'Save Changes'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Appearance */}
      <section>
        <span className="label-sm mb-3 block">Appearance</span>
        <Card>
          <CardHeader>
            <CardTitle>Theme</CardTitle>
            <CardDescription>Customize the look and feel</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <button
                onClick={() => theme === 'dark' && toggleTheme()}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-xl p-4 transition-all cursor-pointer',
                  theme === 'light'
                    ? 'bg-muted shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'bg-transparent hover:bg-muted/50',
                )}
              >
                <Sun className="h-5 w-5" />
                <span className="text-xs font-medium">Light</span>
              </button>
              <button
                onClick={() => theme === 'light' && toggleTheme()}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-xl p-4 transition-all cursor-pointer',
                  theme === 'dark'
                    ? 'bg-muted shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'bg-transparent hover:bg-muted/50',
                )}
              >
                <Moon className="h-5 w-5" />
                <span className="text-xs font-medium">Dark</span>
              </button>
              <button
                className="flex flex-col items-center gap-2 rounded-xl p-4 opacity-40 cursor-not-allowed"
                disabled
              >
                <Monitor className="h-5 w-5" />
                <span className="text-xs font-medium">System</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Notifications */}
      <section>
        <span className="label-sm mb-3 block">Notifications</span>
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Configure how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Email notifications', description: 'Receive order updates via email', defaultChecked: true },
                { label: 'Push notifications', description: 'Browser push notifications', defaultChecked: false },
                { label: 'Marketing emails', description: 'Receive promotional content', defaultChecked: false },
              ].map(item => (
                <label key={item.label} className="flex items-center justify-between cursor-pointer py-1">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                  <input
                    type="checkbox"
                    defaultChecked={item.defaultChecked}
                    className="h-4 w-4 rounded accent-primary"
                  />
                </label>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
