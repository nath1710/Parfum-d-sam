'use client';

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { ShoppingBag, Lock } from 'lucide-react'

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">
              Finalizar Compra
            </h1>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Order summary */}
              <div className="md:col-span-2 space-y-6">
                <Card className="p-6 bg-card border-border">
                  <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                    Tu Pedido
                  </h2>
                  <div className="flex items-center gap-6 pb-6 border-b border-border">
                    <div className="w-24 h-24 bg-muted/20 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src="/elegant-perfume-bottle.png" 
                        alt="Perfume"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif font-bold text-lg">Midnight Reverie</h3>
                      <p className="text-sm text-foreground/60">50ml Eau de Parfum</p>
                    </div>
                    <p className="text-xl font-bold text-primary">$320</p>
                  </div>
                  <div className="pt-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Subtotal</span>
                      <span>$320</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Envío</span>
                      <span className="text-primary">Gratis</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
                      <span>Total</span>
                      <span className="text-primary">$320</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-primary" />
                    Pago Seguro
                  </h3>
                  <p className="text-sm text-foreground/70 mb-6">
                    Todos los pagos son procesados de forma segura. Tu información está protegida.
                  </p>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12">
                    Proceder al Pago
                  </Button>
                </Card>
              </div>

              {/* Side info */}
              <div className="space-y-6">
                <Card className="p-6 bg-card border-border">
                  <h3 className="font-serif font-bold mb-4">Garantía de Satisfacción</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Si no estás completamente satisfecho con tu fragancia, puedes devolverla dentro de los primeros 30 días.
                  </p>
                </Card>

                <Card className="p-6 bg-card border-border">
                  <h3 className="font-serif font-bold mb-4">Envío Gratis</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Disfruta de envío gratuito en todos los pedidos superiores a $200.
                  </p>
                </Card>

                <Card className="p-6 bg-card border-border">
                  <h3 className="font-serif font-bold mb-4">Embalaje Premium</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Cada fragancia viene en un embalaje de lujo listo para regalo.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
