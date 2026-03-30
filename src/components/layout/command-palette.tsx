import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Search,
} from 'lucide-react'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

const commands = [
  { icon: LayoutDashboard, label: 'Go to Dashboard', path: '/', keywords: 'home overview' },
  { icon: Users, label: 'Go to Users', path: '/users', keywords: 'people team' },
  { icon: Package, label: 'Go to Products', path: '/products', keywords: 'inventory items' },
  { icon: ShoppingCart, label: 'Go to Orders', path: '/orders', keywords: 'sales purchases' },
  { icon: BarChart3, label: 'Go to Analytics', path: '/analytics', keywords: 'charts reports' },
  { icon: Settings, label: 'Go to Settings', path: '/settings', keywords: 'preferences config' },
]

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  if (!open) return null

  const filtered = commands.filter(
    cmd =>
      cmd.label.toLowerCase().includes(query.toLowerCase()) ||
      cmd.keywords.toLowerCase().includes(query.toLowerCase()),
  )

  const handleSelect = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      {/* Backdrop — glassmorphism */}
      <div
        className="fixed inset-0"
        style={{ backgroundColor: 'rgba(198, 198, 205, 0.25)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
        onClick={onClose}
      />

      {/* Palette — glass surface */}
      <div
        className="relative w-full max-w-lg rounded-2xl shadow-2xl mx-4 overflow-hidden"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.60)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(198, 198, 205, 0.15)',
        }}
      >
        <div className="flex items-center gap-2 px-4" style={{ borderBottom: '1px solid rgba(198, 198, 205, 0.15)' }}>
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent py-3.5 text-sm outline-none placeholder:text-muted-foreground text-foreground"
          />
          <kbd className="hidden sm:inline-flex h-5 items-center rounded bg-black/[0.06] px-1.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No results found.</p>
          ) : (
            filtered.map(cmd => (
              <button
                key={cmd.path}
                onClick={() => handleSelect(cmd.path)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-black/[0.04] transition-colors cursor-pointer"
              >
                <cmd.icon className="h-4 w-4 text-muted-foreground" />
                <span>{cmd.label}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
