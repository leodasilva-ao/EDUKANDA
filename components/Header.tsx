"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BookOpen, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Início" },
    { href: "/sobre", label: "Sobre Nós" },
    { href: "/funcionalidades", label: "Funcionalidades" },
    { href: "/disciplinas", label: "Disciplinas" },
    { href: "/testemunhos", label: "Testemunhos" },
    { href: "/contactos", label: "Contactos" },
  ]

  const navigateTo = (href: string) => {
    window.location.href = href
  }

  const isActive = (href: string) => {
    if (typeof window !== "undefined") {
      if (href === "/") {
        return window.location.pathname === "/"
      }
      return window.location.pathname.startsWith(href)
    }
    return false
  }

  return (
    <header className="header-bg shadow-md sticky top-0 z-50 animate-slideInFromTop border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigateTo("/")}>
          <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-green-600 rounded-full flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">EDUKANDA</h1>
            <p className="text-sm text-orange-600 dark:text-orange-400">Para cada aluno, um caminho</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => navigateTo(item.href)}
              className={`nav-text transition-colors duration-200 ${
                isActive(item.href)
                  ? "text-orange-600 dark:text-orange-400 font-semibold"
                  : "hover:text-orange-600 dark:hover:text-orange-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <Button
            className="hidden md:block bg-orange-600 hover:bg-orange-700 text-white"
            onClick={() => navigateTo("/comecar")}
          >
            Começar Agora
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden mobile-menu-bg border-t">
          <nav className="px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  navigateTo(item.href)
                  setMobileMenuOpen(false)
                }}
                className={`block nav-text transition-colors duration-200 text-left w-full ${
                  isActive(item.href)
                    ? "text-orange-600 dark:text-orange-400 font-semibold"
                    : "hover:text-orange-600 dark:hover:text-orange-400"
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button
              className="w-full bg-orange-600 hover:bg-orange-700 text-white mt-4"
              onClick={() => {
                setMobileMenuOpen(false)
                navigateTo("/comecar")
              }}
            >
              Começar Agora
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
