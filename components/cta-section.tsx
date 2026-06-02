import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="relative bg-primary rounded-2xl p-12 md:p-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />
          
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6 text-balance">
              ¿Listo para llevar tu negocio al siguiente nivel?
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              Agenda una consulta gratuita y descubre cómo puedo ayudarte a alcanzar 
              tus objetivos digitales. Sin compromisos, solo soluciones.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
              >
                <a href="#contacto">
                  Hablemos de tu Proyecto
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <a 
                href="https://wa.me/1234567890" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-medium"
              >
                O escríbeme por WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
