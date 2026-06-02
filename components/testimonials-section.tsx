"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "María González",
    role: "CEO, TechStart",
    content: "Carlos transformó completamente nuestra presencia digital. El nuevo sitio web aumentó nuestras conversiones en un 300%. Su profesionalismo y atención al detalle son excepcionales.",
    rating: 5
  },
  {
    name: "Roberto Sánchez",
    role: "Director, Innovatech",
    content: "La automatización que implementó nos ahorra más de 20 horas semanales. Una inversión que se pagó sola en el primer mes. Totalmente recomendado.",
    rating: 5
  },
  {
    name: "Ana Martínez",
    role: "Fundadora, EcoStore",
    content: "Desde que trabajamos con Carlos, nuestro e-commerce ha crecido un 400%. Entiende perfectamente las necesidades del negocio y siempre supera las expectativas.",
    rating: 5
  },
  {
    name: "Luis Fernández",
    role: "CMO, DataFlow",
    content: "El mejor consultor digital con el que he trabajado. Su estrategia de marketing nos ayudó a duplicar nuestros leads en solo 3 meses.",
    rating: 5
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonios" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
            Testimonios
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Lo que dicen mis clientes
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            La satisfacción de mis clientes es mi mayor logro. 
            Aquí comparten sus experiencias trabajando conmigo.
          </p>
        </div>
        
        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-12 border border-border relative">
            <Quote className="absolute top-8 left-8 h-12 w-12 text-accent/20" />
            
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                &ldquo;{testimonials[currentIndex].content}&rdquo;
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-accent font-semibold text-lg">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
                
                {/* Navigation */}
                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
                    aria-label="Anterior testimonio"
                  >
                    <ChevronLeft className="h-5 w-5 text-foreground" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
                    aria-label="Siguiente testimonio"
                  >
                    <ChevronRight className="h-5 w-5 text-foreground" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-accent" : "bg-border"
                }`}
                aria-label={`Ver testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
