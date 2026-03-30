import { useEffect, useState } from 'react'
import { Moon, Sun, Search, Menu, X, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { useTheme } from '@/context/theme-context'
import { CommandPalette } from './command-palette'

interface HeaderProps {
  onMenuToggle: () => void
  mobileMenuOpen: boolean
}

export function Header({ onMenuToggle, mobileMenuOpen }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen(prev => !prev)
      }
      if (e.key === 'Escape') {
        setCommandOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 bg-background/80 backdrop-blur-md px-4 lg:px-6">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuToggle}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {/* Search */}
        <button
          onClick={() => setCommandOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted transition-colors w-full max-w-sm cursor-pointer"
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search...</span>
          <kbd className="ml-auto hidden sm:inline-flex h-5 items-center gap-1 rounded bg-background/80 px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            <span className="text-xs">Ctrl</span>K
          </kbd>
        </button>

        <div className="flex items-center gap-1 ml-auto">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ba1a1a] text-[10px] font-medium text-white">
              3
            </span>
          </Button>

          {/* Theme toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {/* User avatar */}
          <div className="flex items-center gap-2 pl-3 ml-1">
            <Avatar initials="MG" className="h-8 w-8" />
            <div className="hidden md:block">
              <p className="text-sm font-medium">Matt Grant</p>
              <p className="text-[11px] text-muted-foreground">admin</p>
            </div>
          </div>
        </div>
      </header>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  )
}
