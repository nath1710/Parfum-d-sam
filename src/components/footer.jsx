export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">Parfum d'Sam</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Tu fragancia personalizada, creada para reflejar tu esencia única.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">Enlaces</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-sm text-foreground/70 hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="/test" className="text-sm text-foreground/70 hover:text-primary transition-colors">Test</a></li>
              <li><a href="#" className="text-sm text-foreground/70 hover:text-primary transition-colors">Sobre nosotros</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">Contacto</h4>
            <p className="text-sm text-foreground/70">info@parfumdsam.com</p>
            <p className="text-sm text-foreground/70">+57 324 567 8690</p>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-xs text-foreground/50">© 2025 Parfum d'Sam. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}