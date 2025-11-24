'use client';

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Link from 'next/link'

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Tu Fragancia Personalizada</p>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">
              Midnight <span className="text-primary">Reverie</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-pretty leading-relaxed">
              Una fragancia sofisticada que captura la elegancia de la noche, con toques misteriosos y seductores que reflejan tu personalidad única.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mb-16">
            {/* Product card */}
            <Card className="p-8 bg-card border-border shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <img 
                  src="/luxury-perfume-bottle-elegant-dark-amber-glass.jpg" 
                  alt="Midnight Reverie Perfume"
                  className="w-full h-auto mb-6"
                />
                <div className="text-center">
                  <p className="text-3xl font-serif font-bold text-primary mb-2">$320</p>
                  <p className="text-sm text-foreground/60">50ml Eau de Parfum</p>
                </div>
              </div>
            </Card>

            {/* Notes */}
            <div className="space-y-8">
              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-serif font-bold text-primary mb-4">Notas Superiores</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-foreground text-sm rounded-full">Bergamota</span>
                  <span className="px-3 py-1 bg-primary/10 text-foreground text-sm rounded-full">Pimienta Rosa</span>
                  <span className="px-3 py-1 bg-primary/10 text-foreground text-sm rounded-full">Cardamomo</span>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-serif font-bold text-primary mb-4">Notas de Corazón</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary/20 text-foreground text-sm rounded-full">Rosa de Damasco</span>
                  <span className="px-3 py-1 bg-secondary/20 text-foreground text-sm rounded-full">Iris</span>
                  <span className="px-3 py-1 bg-secondary/20 text-foreground text-sm rounded-full">Jazmín</span>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-serif font-bold text-primary mb-4">Notas de Fondo</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-muted/20 text-foreground text-sm rounded-full">Ámbar</span>
                  <span className="px-3 py-1 bg-muted/20 text-foreground text-sm rounded-full">Pachulí</span>
                  <span className="px-3 py-1 bg-muted/20 text-foreground text-sm rounded-full">Vainilla</span>
                  <span className="px-3 py-1 bg-muted/20 text-foreground text-sm rounded-full">Almizcle</span>
                </div>
              </Card>
            </div>
          </div>

          {/* Story */}
          <div className="max-w-4xl mx-auto mb-16">
            <Card className="p-8 md:p-12 bg-card border-border">
              <h2 className="text-2xl font-serif font-bold mb-6 text-primary">Tu Historia</h2>
              <p className="text-foreground/80 leading-relaxed mb-4 text-pretty">
                Midnight Reverie es más que una fragancia, es una experiencia sensorial que captura la esencia de tu personalidad sofisticada y misteriosa. Inspirada en las noches estrelladas y los momentos de introspección, esta fragancia única combina la frescura cítrica de la bergamota con la calidez sensual del ámbar.
              </p>
              <p className="text-foreground/80 leading-relaxed text-pretty">
                Las notas florales de rosa de Damasco e iris aportan una elegancia atemporal, mientras que el pachulí y el almizcle crean una base profunda y seductora que perdura en la piel. Cada nota ha sido cuidadosamente seleccionada para reflejar tu gusto por lo exclusivo y tu apreciación por los detalles refinados.
              </p>
            </Card>
          </div>

          {/* CTA */}
          <div className="max-w-4xl mx-auto text-center">
            <Link href="/checkout">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-12 py-6 h-auto">
                Comprar Mi Perfume
              </Button>
            </Link>
            <p className="text-sm text-foreground/60 mt-4">Envío gratuito en pedidos superiores a $200</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}