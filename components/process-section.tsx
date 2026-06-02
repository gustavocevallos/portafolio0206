import { Search, Target, Code, Rocket, HeadphonesIcon } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Análisis",
    description: "Estudiamos tu negocio, mercado y objetivos para entender exactamente qué necesitas."
  },
  {
    icon: Target,
    number: "02",
    title: "Estrategia",
    description: "Diseñamos un plan de acción personalizado con metas claras y tiempos definidos."
  },
  {
    icon: Code,
    number: "03",
    title: "Desarrollo",
    description: "Implementamos la solución con las mejores tecnologías y prácticas del mercado."
  },
  {
    icon: Rocket,
    number: "04",
    title: "Entrega",
    description: "Lanzamos tu proyecto con pruebas exhaustivas y capacitación completa."
  },
  {
    icon: HeadphonesIcon,
    number: "05",
    title: "Soporte",
    description: "Acompañamiento continuo para asegurar el éxito a largo plazo de tu inversión."
  }
]

export function ProcessSection() {
  return (
    <section id="proceso" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
            Proceso de Trabajo
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Un método probado para resultados excepcionales
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Mi proceso de trabajo está diseñado para maximizar el valor de tu inversión 
            y asegurar que cada proyecto se entregue con la más alta calidad.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="relative text-center"
              >
                {/* Icon Container */}
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-card border-2 border-border rounded-full mb-6 mx-auto z-10">
                  <step.icon className="h-8 w-8 text-accent" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
