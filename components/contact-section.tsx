"use client"

import { useActionState, useEffect, useRef } from "react"
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { submitContactForm, type ContactFormState } from "@/app/actions/contact"

const initialState: ContactFormState = {
  success: false,
  message: "",
}

export function ContactSection() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset()
    }
  }, [state.success])

  return (
    <section id="contacto" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
            Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Hablemos de tu próximo proyecto
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Estoy aquí para ayudarte. Cuéntame sobre tu proyecto y te responderé 
            en menos de 24 horas con una propuesta personalizada.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Información de contacto
              </h3>
              
              <div className="space-y-4">
                <a 
                  href="mailto:hola@carlosmendoza.com"
                  className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors group"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium">hola@carlosmendoza.com</p>
                  </div>
                </a>
                
                <a 
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors group"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">WhatsApp</p>
                    <p className="text-foreground font-medium">+1 234 567 890</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ubicación</p>
                    <p className="text-foreground font-medium">Ciudad de México, MX</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-4">
                Sígueme en redes
              </h4>
              <div className="flex gap-3">
                {[
                  { name: "LinkedIn", href: "#" },
                  { name: "Twitter", href: "#" },
                  { name: "GitHub", href: "#" },
                  { name: "Instagram", href: "#" }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="px-4 py-2 bg-card border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
            
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/1234567890?text=Hola%20Carlos,%20me%20gustaría%20saber%20más%20sobre%20tus%20servicios"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg hover:bg-green-500/20 transition-colors"
            >
              <MessageCircle className="h-5 w-5 text-green-600" />
              <span className="text-green-700 font-medium">
                Escríbeme directo por WhatsApp
              </span>
            </a>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form ref={formRef} action={formAction} className="bg-card p-8 rounded-xl border border-border">
              {/* Status Message */}
              {state.message && (
                <div
                  className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                    state.success
                      ? "bg-green-500/10 border border-green-500/20 text-green-700"
                      : "bg-red-500/10 border border-red-500/20 text-red-700"
                  }`}
                >
                  {state.success ? (
                    <CheckCircle className="h-5 w-5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 shrink-0" />
                  )}
                  <p className="text-sm font-medium">{state.message}</p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={isPending}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="Tu nombre"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={isPending}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="tu@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    disabled={isPending}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="+1 234 567 890"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Servicio de interés
                  </label>
                  <select
                    id="service"
                    name="service"
                    disabled={isPending}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="consultoria">Consultoría Digital</option>
                    <option value="desarrollo">Desarrollo Web</option>
                    <option value="automatizacion">Automatización</option>
                    <option value="marketing">Marketing Digital</option>
                    <option value="uxui">Diseño UX/UI</option>
                    <option value="gestion">Gestión Empresarial</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-6">
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Cuéntame sobre tu proyecto *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={isPending}
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-all resize-none text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Describe tu proyecto, objetivos y cualquier detalle relevante..."
                />
              </div>
              
              <div className="mt-6">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar Mensaje
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground text-center mt-4">
                Respondo en menos de 24 horas. Tu información está segura.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
