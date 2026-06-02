"use server"

import { createClient } from "@/lib/supabase/server"

export type ContactFormState = {
  success: boolean
  message: string
}

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const service = formData.get("service") as string
  const message = formData.get("message") as string

  // Validation
  if (!name || !email || !message) {
    return {
      success: false,
      message: "Por favor completa todos los campos requeridos.",
    }
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return {
      success: false,
      message: "Por favor ingresa un correo electrónico válido.",
    }
  }

  try {
    const supabase = await createClient()

    const { error } = await supabase.from("contact_messages").insert({
      name,
      email,
      phone: phone || null,
      service: service || null,
      message,
    })

    if (error) {
      console.error("Supabase error:", error)
      return {
        success: false,
        message: "Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.",
      }
    }

    return {
      success: true,
      message: "¡Mensaje enviado con éxito! Te contactaré pronto.",
    }
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return {
      success: false,
      message: "Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.",
    }
  }
}
