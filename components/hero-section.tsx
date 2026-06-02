"use client"

import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(100,150,200,0.05),transparent_50%)]" />
      
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
            Consultor & Desarrollador Web
          </p>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
            Transformo ideas en{" "}
            <span className="text-accent">soluciones digitales</span>{" "}
            de alto impacto
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
            Ayudo a empresas y emprendedores a crecer con estrategias digitales, 
            desarrollo web profesional y automatización de procesos. 
            Resultados medibles, enfoque personalizado.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              <a href="#contacto">
                Solicitar Consulta
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-border hover:bg-secondary"
            >
              <a href="#servicios">Ver Servicios</a>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "10+", label: "Años de Experiencia" },
              { number: "150+", label: "Clientes Atendidos" },
              { number: "200+", label: "Proyectos Completados" },
              { number: "98%", label: "Clientes Satisfechos" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-foreground">{stat.number}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#sobre-mi" aria-label="Scroll down">
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </a>
      </div>
    </section>
  )
}
