import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-bold text-primary tracking-wider hover:opacity-80 transition-opacity">
          Parfum d'Sam
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link href="/test" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Test
            </Link>
            <Link href="#" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Contacto
            </Link>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}