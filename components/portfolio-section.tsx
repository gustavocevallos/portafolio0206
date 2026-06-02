"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"

const categories = ["Todos", "Web", "Marketing", "Automatización", "UX/UI"]

const projects = [
  {
    title: "E-commerce Premium",
    category: "Web",
    description: "Tienda online con +300% de aumento en conversiones",
    result: "+300% conversiones",
    image: "bg-gradient-to-br from-accent/20 to-primary/20"
  },
  {
    title: "App de Gestión",
    category: "Web",
    description: "Sistema interno que redujo tiempos operativos en un 60%",
    result: "-60% tiempo operativo",
    image: "bg-gradient-to-br from-primary/20 to-accent/10"
  },
  {
    title: "Campaña Digital",
    category: "Marketing",
    description: "Estrategia integral con ROI de 450% en 3 meses",
    result: "450% ROI",
    image: "bg-gradient-to-br from-accent/10 to-primary/30"
  },
  {
    title: "CRM Automatizado",
    category: "Automatización",
    description: "Sistema que automatizó el 80% de tareas repetitivas",
    result: "80% automatización",
    image: "bg-gradient-to-br from-primary/30 to-accent/20"
  },
  {
    title: "Rediseño Portal",
    category: "UX/UI",
    description: "Nueva experiencia de usuario con +200% engagement",
    result: "+200% engagement",
    image: "bg-gradient-to-br from-accent/30 to-primary/10"
  },
  {
    title: "Landing Pages",
    category: "Marketing",
    description: "Serie de landings con tasa de conversión del 12%",
    result: "12% conversión",
    image: "bg-gradient-to-br from-primary/10 to-accent/30"
  }
]

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  
  const filteredProjects = activeCategory === "Todos" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="portafolio" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
            Portafolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Proyectos que generan resultados reales
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Cada proyecto es una oportunidad de crear impacto. Aquí algunos 
            ejemplos de cómo he ayudado a mis clientes a alcanzar sus objetivos.
          </p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-secondary border border-border"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div 
              key={index}
              className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 ${project.image} relative`}>
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="p-2 bg-card/90 rounded-full inline-flex">
                    <ExternalLink className="h-4 w-4 text-foreground" />
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <span className="text-xs font-medium text-accent uppercase tracking-wide">
                  {project.category}
                </span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-accent">
                    {project.result}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
