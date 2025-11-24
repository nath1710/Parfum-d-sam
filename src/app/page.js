import Link from "next/link";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Sparkles, Droplet, Heart } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 dark">
        {/* VIDEO DE FONDO */}
        <video
          src="/video_1.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Capa oscura opcional (para que se lea bien el texto) */}
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-6 animate-fade-in font-sans">
              Descubre tu esencia
            </p>
            <h1 className="text-foreground text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight text-balance animate-fade-in-up">
              Tu Fragancia, <span className="text-primary">Tu Identidad</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 mb-12 leading-relaxed max-w-2xl mx-auto text-pretty animate-fade-in-up delay-100 font-sans">
              Descubre el perfume que cuenta tu historia. Nuestro test de
              personalidad con IA crea una fragancia única que refleja tu
              verdadera esencia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-200">
              <Link href="/test">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-10 py-7 h-auto shadow-lg hover:shadow-xl transition-all"
                >
                  Comenzar Test de Personalidad
                </Button>
              </Link>
            </div>

            {/* Scroll indicator */}
            <div className="mt-20 animate-bounce">
              <p className="text-xs uppercase tracking-widest text-foreground/50 font-sans">
                Desliza para explorar
              </p>
            </div>
          </div>
        </div>

        {/* Product image overlay
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg opacity-10 pointer-events-none">
          <img
            src="/elegant-perfume-bottle-dark-luxury.jpg"
            alt="Perfume"
            className="w-full h-auto"
          />
        </div> */}
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">
                Personalizado con IA
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed font-sans">
                Inteligencia artificial que analiza tu personalidad para crear
                una fragancia única y personal.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                <Droplet className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">
                Ingredientes Premium
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed font-sans">
                Esencias de la más alta calidad para una experiencia olfativa
                excepcional y duradera.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">
                Absolutamente Único
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed font-sans">
                Tu perfume cuenta tu historia. Una fragancia que complementa tu
                estilo personal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">
              Tu fragancia personalizada te espera
            </h2>
            <p className="text-lg text-foreground/70 mb-8 text-pretty font-sans">
              Completa nuestro test de 24 preguntas y descubre el perfume
              diseñado exclusivamente para ti.
            </p>
            <Link href="/test">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-10 py-7 h-auto shadow-lg hover:shadow-xl transition-all"
              >
                Comenzar ahora
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
