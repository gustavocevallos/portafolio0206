"use client"

import { useState, useEffect } from "react"
import { getContactMessages, markAsRead, deleteMessage } from "@/app/actions/messages"
import { Mail, Phone, Calendar, Trash2, Check, CheckCheck, ArrowLeft, Inbox, Filter } from "lucide-react"
import Link from "next/link"

interface Message {
  id: string
  name: string
  email: string
  phone: string | null
  service: string | null
  message: string
  created_at: string
  read: boolean
}

export default function AdminMensajes() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all")
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)

  useEffect(() => {
    loadMessages()
  }, [])

  async function loadMessages() {
    setLoading(true)
    const { messages: data } = await getContactMessages()
    setMessages(data)
    setLoading(false)
  }

  async function handleMarkAsRead(id: string) {
    await markAsRead(id)
    setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m))
    if (selectedMessage?.id === id) {
      setSelectedMessage({ ...selectedMessage, read: true })
    }
  }

  async function handleDelete(id: string) {
    if (confirm("¿Estás seguro de que deseas eliminar este mensaje?")) {
      await deleteMessage(id)
      setMessages(messages.filter(m => m.id !== id))
      if (selectedMessage?.id === id) {
        setSelectedMessage(null)
      }
    }
  }

  const filteredMessages = messages.filter(m => {
    if (filter === "unread") return !m.read
    if (filter === "read") return m.read
    return true
  })

  const unreadCount = messages.filter(m => !m.read).length

  function formatDate(dateString: string) {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  function getServiceLabel(service: string | null) {
    const services: Record<string, string> = {
      consultoria: "Consultoría",
      desarrollo: "Desarrollo Web",
      automatizacion: "Automatización",
      marketing: "Marketing Digital",
      uxui: "Diseño UX/UI",
      gestion: "Gestión Empresarial"
    }
    return service ? services[service] || service : "No especificado"
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link 
                href="/" 
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Volver al sitio</span>
              </Link>
              <div className="h-6 w-px bg-slate-200" />
              <h1 className="text-xl font-semibold text-slate-900">Mensajes de Contacto</h1>
            </div>
            {unreadCount > 0 && (
              <span className="bg-cyan-500 text-white text-sm font-medium px-3 py-1 rounded-full">
                {unreadCount} sin leer
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex items-center gap-2 mb-6">
          <Filter className="w-5 h-5 text-slate-400" />
          <div className="flex gap-2">
            {(["all", "unread", "read"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {f === "all" ? "Todos" : f === "unread" ? "Sin leer" : "Leídos"}
                {f === "all" && ` (${messages.length})`}
                {f === "unread" && ` (${unreadCount})`}
                {f === "read" && ` (${messages.length - unreadCount})`}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Inbox className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-900 mb-2">No hay mensajes</h2>
            <p className="text-slate-500">Los mensajes del formulario de contacto aparecerán aquí.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Message List */}
            <div className="lg:col-span-1 space-y-3">
              {filteredMessages.map((message) => (
                <button
                  key={message.id}
                  onClick={() => {
                    setSelectedMessage(message)
                    if (!message.read) handleMarkAsRead(message.id)
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selectedMessage?.id === message.id
                      ? "bg-cyan-50 border-cyan-200 ring-2 ring-cyan-500"
                      : message.read
                      ? "bg-white border-slate-200 hover:border-slate-300"
                      : "bg-white border-cyan-200 hover:border-cyan-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className={`font-medium ${message.read ? "text-slate-700" : "text-slate-900"}`}>
                      {message.name}
                    </span>
                    {!message.read && (
                      <span className="w-2 h-2 bg-cyan-500 rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                  <p className="text-sm text-slate-500 truncate mb-2">{message.message}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar className="w-3 h-3" />
                    {formatDate(message.created_at)}
                  </div>
                </button>
              ))}
            </div>

            {/* Message Detail */}
            <div className="lg:col-span-2">
              {selectedMessage ? (
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  {/* Detail Header */}
                  <div className="p-6 border-b border-slate-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-slate-900 mb-1">
                          {selectedMessage.name}
                        </h2>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                          <a 
                            href={`mailto:${selectedMessage.email}`}
                            className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                            {selectedMessage.email}
                          </a>
                          {selectedMessage.phone && (
                            <a 
                              href={`tel:${selectedMessage.phone}`}
                              className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                            >
                              <Phone className="w-4 h-4" />
                              {selectedMessage.phone}
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {selectedMessage.read ? (
                          <span className="flex items-center gap-1 text-sm text-slate-400">
                            <CheckCheck className="w-4 h-4" />
                            Leído
                          </span>
                        ) : (
                          <button
                            onClick={() => handleMarkAsRead(selectedMessage.id)}
                            className="flex items-center gap-1 text-sm text-cyan-600 hover:text-cyan-700 transition-colors"
                          >
                            <Check className="w-4 h-4" />
                            Marcar como leído
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(selectedMessage.id)}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Detail Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-slate-500">Servicio:</span>
                        <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                          {getServiceLabel(selectedMessage.service)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Calendar className="w-4 h-4" />
                        {formatDate(selectedMessage.created_at)}
                      </div>
                    </div>

                    <div className="prose prose-slate max-w-none">
                      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
                        Mensaje
                      </h3>
                      <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                        {selectedMessage.message}
                      </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8 pt-6 border-t border-slate-200">
                      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
                        Acciones rápidas
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={`mailto:${selectedMessage.email}?subject=Re: Consulta desde el sitio web`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          Responder por email
                        </a>
                        {selectedMessage.phone && (
                          <a
                            href={`https://wa.me/${selectedMessage.phone.replace(/\D/g, "")}?text=Hola ${selectedMessage.name}, gracias por contactarme a través de mi sitio web.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            Responder por WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center h-full flex flex-col items-center justify-center">
                  <Mail className="w-16 h-16 text-slate-300 mb-4" />
                  <h2 className="text-xl font-semibold text-slate-900 mb-2">Selecciona un mensaje</h2>
                  <p className="text-slate-500">Haz clic en un mensaje de la lista para ver los detalles.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
