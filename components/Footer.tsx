"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import { useState } from "react"

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simular inscrição na newsletter
    setTimeout(() => {
      setNewsletterSubmitted(true)
      setNewsletterEmail("")
      setTimeout(() => setNewsletterSubmitted(false), 5000)
    }, 1000)
  }

  const navigateTo = (href: string) => {
    window.location.href = href
  }

  const handleAlert = (message: string) => {
    alert(message)
  }

  return (
    <footer className="bg-slate-800 dark:bg-slate-900 text-white py-12 theme-transition">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6 cursor-pointer" onClick={() => navigateTo("/")}>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-green-600 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">EDUKANDA</h3>
                <p className="text-sm text-orange-400">Para cada aluno, um caminho</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Transformando a educação em Angola através da inteligência artificial e personalização do ensino.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigateTo("/")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/sobre")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/funcionalidades")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Funcionalidades
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/disciplinas")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Disciplinas
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigateTo("/ajuda")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Central de Ajuda
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/tutoriais")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Tutoriais
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/contactos")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Contactos
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/politica-privacidade")}
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Política de Privacidade
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <button
                onClick={() => handleAlert("Abrindo Facebook da EDUKANDA... 📘")}
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors animate-heartbeat hover:animate-pulse-custom"
              >
                <Facebook className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleAlert("Abrindo Instagram da EDUKANDA... 📸")}
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors animate-heartbeat hover:animate-pulse-custom"
              >
                <Instagram className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleAlert("Abrindo LinkedIn da EDUKANDA... 💼")}
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors animate-heartbeat hover:animate-pulse-custom"
              >
                <Linkedin className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleAlert("Abrindo YouTube da EDUKANDA... 🎥")}
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors animate-heartbeat hover:animate-pulse-custom"
              >
                <Youtube className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">
              <p className="text-sm text-slate-400 mb-2">Receba novidades:</p>
              {newsletterSubmitted ? (
                <div className="text-green-400 text-sm">✅ Inscrito com sucesso!</div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex">
                  <Input
                    placeholder="Seu email"
                    className="bg-slate-700 border-slate-600 text-white placeholder-slate-400 rounded-r-none"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <Button type="submit" className="bg-orange-600 hover:bg-orange-700 rounded-l-none">
                    OK
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <p className="text-slate-400">
            © 2024 EDUKANDA - Plataforma Nacional de Educação Personalizada com IA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
