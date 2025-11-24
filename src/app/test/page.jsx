'use client';

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

const questions = [
  {
    id: 1,
    question: "¿Cómo prefieres empezar tu día?",
    options: [
      "Con energía y movimiento",
      "Con música tranquila",
      "Con un café fuerte y rutina",
      "Sin prisa, relajado",
      "Meditando o leyendo"
    ]
  },
  {
    id: 2,
    question: "¿Cuál es tu clima favorito?",
    options: [
      "Soleado y cálido",
      "Lluvioso y melancólico",
      "Frío y nevado",
      "Templado, con brisa",
      "Tropical, húmedo"
    ]
  },
  {
    id: 3,
    question: "¿Qué tipo de música escuchas más?",
    options: [
      "Pop / Reguetón",
      "Clásica",
      "Jazz / Soul",
      "Rock / Metal",
      "Electrónica / Experimental"
    ]
  },
  {
    id: 4,
    question: "¿Qué actividad disfrutas más en tu tiempo libre?",
    options: [
      "Salir con amigos",
      "Cocinar / compartir",
      "Leer / estudiar",
      "Caminar en la naturaleza",
      "Ver series o descansar"
    ]
  },
  {
    id: 5,
    question: "¿Qué bebida prefieres en una salida?",
    options: [
      "Cóctel cítrico",
      "Café espresso",
      "Té de hierbas",
      "Vino tinto",
      "Agua con gas"
    ]
  },
  {
    id: 6,
    question: "¿Qué aroma te atrae más?",
    options: [
      "Frutas frescas",
      "Flores delicadas",
      "Vainilla / dulce",
      "Maderas",
      "Especias cálidas"
    ]
  },
  {
    id: 7,
    question: "¿Cómo reaccionas en una fiesta?",
    options: [
      "Soy el centro de atención",
      "Me gusta conversar con pocos",
      "Organizo que todo salga bien",
      "Observo y disfruto desde atrás",
      "Propongo juegos o ideas nuevas"
    ]
  },
  {
    id: 8,
    question: "¿Qué color te representa más?",
    options: [
      "Amarillo",
      "Azul",
      "Verde",
      "Negro",
      "Morado"
    ]
  },
  {
    id: 9,
    question: "¿Cómo manejas el estrés?",
    options: [
      "Haciendo ejercicio",
      "Hablando con alguien",
      "Siguiendo una rutina",
      "Meditando / respirando",
      "Guardando calma"
    ]
  },
  {
    id: 10,
    question: "¿Qué lugar prefieres para vacacionar?",
    options: [
      "Playa soleada",
      "Montaña tranquila",
      "Ciudad cultural",
      "Campo verde",
      "Aventura exótica"
    ]
  },
  {
    id: 11,
    question: "¿Cómo describirías tu estilo personal?",
    options: [
      "Llamativo",
      "Romántico",
      "Elegante",
      "Minimalista",
      "Creativo"
    ]
  },
  {
    id: 12,
    question: "¿Qué perfume prefieres en otra persona?",
    options: [
      "Fresco cítrico",
      "Floral ligero",
      "Amaderado seco",
      "Suave y limpio",
      "Especiado intenso"
    ]
  },
  {
    id: 13,
    question: "¿Qué animal te representa mejor?",
    options: [
      "León",
      "Delfín",
      "Búho",
      "Tortuga",
      "Gato"
    ]
  },
  {
    id: 14,
    question: "¿Qué comida disfrutas más?",
    options: [
      "Picante / especiada",
      "Dulce / postres",
      "Parrillada",
      "Comida casera simple",
      "Gourmet / elaborada"
    ]
  },
  {
    id: 15,
    question: "¿Qué fragancia de hogar prefieres?",
    options: [
      "Limón / cítricos",
      "Flores frescas",
      "Maderas secas",
      "Algodón limpio",
      "Incienso / especias"
    ]
  },
  {
    id: 16,
    question: "¿Qué tipo de libros lees más?",
    options: [
      "Aventuras",
      "Románticos",
      "No ficción / productividad",
      "Filosofía / espiritualidad",
      "Misterio / suspenso"
    ]
  },
  {
    id: 17,
    question: "¿Qué ritmo de vida prefieres?",
    options: [
      "Dinámico y activo",
      "Equilibrado y social",
      "Organizado y planificado",
      "Relajado y sin presión",
      "Variado e impredecible"
    ]
  },
  {
    id: 18,
    question: "¿Cuál es tu estación favorita?",
    options: [
      "Verano",
      "Primavera",
      "Invierno",
      "Otoño",
      "Todas, depende de la experiencia"
    ]
  },
  {
    id: 19,
    question: "¿Qué rol sueles tener en un grupo?",
    options: [
      "Líder / motivador",
      "Cuidador / mediador",
      "Organizador / planificador",
      "Observador tranquilo",
      "Innovador / creativo"
    ]
  },
  {
    id: 20,
    question: "¿Qué aroma imaginarías como tuyo?",
    options: [
      "Cítrico fresco y vital",
      "Floral suave y romántico",
      "Amaderado elegante",
      "Limpio y relajante",
      "Especiado misterioso"
    ]
  },
  {
    id: 21,
    question: "¿Cuál es tu rango de edad?",
    options: [
      "15–20",
      "21–30",
      "31–40",
      "41–55",
      "56+"
    ]
  },
  {
    id: 22,
    question: "¿Cuál es tu sexo?",
    options: [
      "Femenino",
      "Masculino",
      "No binario",
      "Prefiero no decirlo",
      "Personalizado"
    ]
  },
  {
    id: 23,
    question: "¿Qué palabra te define mejor?",
    options: [
      "Energía",
      "Amor",
      "Orden",
      "Paz",
      "Creatividad"
    ]
  },
  {
    id: 24,
    question: "Si tu perfume hablara de ti, ¿qué debería transmitir?",
    options: [
      "Alegría",
      "Ternura",
      "Seguridad",
      "Tranquilidad",
      "Misterio"
    ]
  }
];


export default function TestPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (answer) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: answer })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Store answers and navigate to results
      localStorage.setItem('perfumeAnswers', JSON.stringify(answers))
      router.push('/results')
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const isAnswered = answers[questions[currentQuestion].id] !== undefined

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            {/* Progress bar */}
            <div className="mb-12">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-foreground/70">Pregunta {currentQuestion + 1} de {questions.length}</span>
                <span className="text-sm text-primary font-semibold">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-card rounded-full overflow-hidden shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-highlight transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question card */}
            <Card className="p-8 md:p-12 bg-card border-border shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-8 text-balance text-card-foreground">
                {questions[currentQuestion].question}
              </h2>
              
              <div className="space-y-4 mb-8">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className={`w-full p-5 text-left rounded-lg border-2 transition-all duration-200 ${
                      answers[questions[currentQuestion].id] === option
                        ? 'border-primary bg-primary/10 text-card-foreground shadow-md scale-[1.02]'
                        : 'border-border hover:border-primary/50 text-card-foreground/80 hover:shadow-sm'
                    }`}
                  >
                    <span className="font-sans">{option}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="border-primary/30 text-card-foreground disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Siguiente'}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}