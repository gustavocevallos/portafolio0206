import { Award, Users, Briefcase, Target } from "lucide-react"

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              Sobre Mí
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Más de una década creando soluciones digitales excepcionales
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Soy Carlos Mendoza, consultor y desarrollador web con más de 10 años 
              de experiencia ayudando a empresas a transformar su presencia digital. 
              Mi enfoque combina estrategia, tecnología y diseño para crear soluciones 
              que generan resultados tangibles.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Especializado en desarrollo web, automatización de procesos y marketing 
              digital, trabajo con emprendedores y empresas que buscan escalar sus 
              operaciones y maximizar su impacto en el mercado digital.
            </p>
            
            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {[
                "React", "Next.js", "Node.js", "Python", 
                "Marketing Digital", "UX/UI", "Automatización", "SEO"
              ].map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { 
                icon: Award, 
                number: "10+", 
                label: "Años de Experiencia",
                description: "Trayectoria sólida en el sector"
              },
              { 
                icon: Users, 
                number: "150+", 
                label: "Clientes Atendidos",
                description: "Empresas de diversos sectores"
              },
              { 
                icon: Briefcase, 
                number: "200+", 
                label: "Proyectos Completados",
                description: "Soluciones implementadas"
              },
              { 
                icon: Target, 
                number: "98%", 
                label: "Tasa de Éxito",
                description: "Objetivos alcanzados"
              },
            ].map((item, index) => (
              <div 
                key={index}
                className="p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-shadow"
              >
                <item.icon className="h-8 w-8 text-accent mb-4" />
                <p className="text-2xl font-bold text-foreground">{item.number}</p>
                <p className="text-sm font-medium text-foreground mt-1">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
