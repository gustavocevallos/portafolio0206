import { 
  Lightbulb, 
  Code, 
  Zap, 
  TrendingUp, 
  Palette, 
  BarChart3,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Lightbulb,
    title: "Consultoría Digital",
    description: "Análisis estratégico de tu presencia digital y plan de acción personalizado para alcanzar tus objetivos de negocio.",
    benefits: ["Auditoría completa", "Plan estratégico", "KPIs definidos"]
  },
  {
    icon: Code,
    title: "Desarrollo Web",
    description: "Sitios web y aplicaciones modernas, rápidas y optimizadas para convertir visitantes en clientes.",
    benefits: ["Diseño responsive", "SEO optimizado", "Alto rendimiento"]
  },
  {
    icon: Zap,
    title: "Automatización",
    description: "Optimización de procesos mediante automatización inteligente que ahorra tiempo y reduce errores.",
    benefits: ["Flujos automáticos", "Integración de sistemas", "Reducción de costos"]
  },
  {
    icon: TrendingUp,
    title: "Marketing Digital",
    description: "Estrategias de marketing efectivas para aumentar tu visibilidad y generar leads cualificados.",
    benefits: ["Campañas efectivas", "Análisis de datos", "ROI medible"]
  },
  {
    icon: Palette,
    title: "Diseño UX/UI",
    description: "Interfaces intuitivas y atractivas que mejoran la experiencia del usuario y aumentan la conversión.",
    benefits: ["Diseño centrado en usuario", "Prototipos interactivos", "Tests de usabilidad"]
  },
  {
    icon: BarChart3,
    title: "Gestión Empresarial",
    description: "Implementación de herramientas y procesos para una gestión más eficiente de tu negocio.",
    benefits: ["CRM personalizado", "Dashboards", "Reportes automáticos"]
  }
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
            Servicios
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Soluciones integrales para tu crecimiento digital
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ofrezco servicios especializados que se adaptan a las necesidades 
            específicas de tu negocio, desde la estrategia hasta la implementación.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 bg-card rounded-xl border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <service.icon className="h-6 w-6 text-accent" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <a href="#contacto">
              Consultar por un servicio
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
