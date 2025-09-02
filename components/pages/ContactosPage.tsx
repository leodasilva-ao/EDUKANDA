"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock, MessageCircle, Users, Headphones, CheckCircle } from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function ContactosPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    type: "geral",
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simular envio do formulário
    setTimeout(() => {
      setFormSubmitted(true)
      setFormData({ name: "", email: "", phone: "", subject: "", message: "", type: "geral" })
      setTimeout(() => setFormSubmitted(false), 5000)
    }, 1000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      info: "+244 923 456 789",
      description: "Ligue-nos para suporte imediato",
      action: () => alert("Ligando para +244 923 456 789... 📞"),
    },
    {
      icon: Mail,
      title: "Email",
      info: "contacto@edukanda.ao",
      description: "Envie-nos um email",
      action: () => alert("Abrindo cliente de email... 📧"),
    },
    {
      icon: MapPin,
      title: "Endereço",
      info: "Rua da Educação, 123\nLuanda, Angola",
      description: "Visite-nos pessoalmente",
      action: () => alert("Abrindo localização no mapa... 🗺️"),
    },
    {
      icon: Clock,
      title: "Horário",
      info: "Seg-Sex: 8h-18h\nSáb: 9h-13h",
      description: "Horário de atendimento",
      action: () => alert("Informações de horário... ⏰"),
    },
  ]

  const supportTypes = [
    {
      icon: Users,
      title: "Suporte para Pais",
      description: "Ajuda com contas, relatórios e acompanhamento",
      email: "pais@edukanda.ao",
    },
    {
      icon: MessageCircle,
      title: "Suporte Pedagógico",
      description: "Dúvidas sobre conteúdo e metodologia",
      email: "pedagogico@edukanda.ao",
    },
    {
      icon: Headphones,
      title: "Suporte Técnico",
      description: "Problemas técnicos e acesso à plataforma",
      email: "tecnico@edukanda.ao",
    },
    {
      icon: MessageCircle,
      title: "Suporte Comercial",
      description: "Informações sobre planos e preços",
      email: "comercial@edukanda.ao",
    },
  ]

  const handleAlert = (message: string) => {
    alert(message)
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <FloatingElements />

      {/* Header */}
      <Header />
      <Breadcrumbs />

      {/* Hero Section */}
      <section className="py-20 px-4 hero-gradient">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fadeInUp">
            Entre em <span className="text-shimmer">Contacto</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Estamos aqui para ajudar! Entre em contacto connosco através de qualquer um dos canais abaixo
          </p>
        </div>
      </section>

      {/* Informações de Contacto */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((contact, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 100}>
                <Card
                  className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition text-center"
                  onClick={contact.action}
                >
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <contact.icon className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{contact.title}</h3>
                    <p className="text-muted-foreground font-medium mb-2 whitespace-pre-line">{contact.info}</p>
                    <p className="text-muted-foreground text-sm">{contact.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tipos de Suporte */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Tipos de Suporte</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Escolha o tipo de suporte mais adequado para sua necessidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportTypes.map((support, index) => (
              <AnimatedSection key={index} animation="slideInLeft" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <support.icon className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{support.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{support.description}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full bg-transparent"
                      onClick={() => handleAlert(`Contactando ${support.email}... 📧`)}
                    >
                      {support.email}
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário de Contacto */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Envie-nos uma Mensagem</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Preencha o formulário abaixo e entraremos em contacto consigo o mais breve possível.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mt-1">
                    <span className="text-orange-600 dark:text-orange-400 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Resposta Rápida</h3>
                    <p className="text-muted-foreground text-sm">Respondemos a todas as mensagens em até 24 horas</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mt-1">
                    <span className="text-green-600 dark:text-green-400 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Suporte Especializado</h3>
                    <p className="text-muted-foreground text-sm">
                      Nossa equipe é treinada para resolver qualquer dúvida
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mt-1">
                    <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Acompanhamento</h3>
                    <p className="text-muted-foreground text-sm">
                      Fazemos o acompanhamento até sua questão ser resolvida
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8">
                {formSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold text-green-600 mb-2">Mensagem Enviada!</h3>
                    <p className="text-muted-foreground">
                      Obrigado pelo seu contacto. A nossa equipe entrará em contacto consigo em breve!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Nome Completo *</label>
                        <Input
                          placeholder="Seu nome completo"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Telefone</label>
                        <Input
                          placeholder="+244 9XX XXX XXX"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Tipo de Contacto</label>
                        <select
                          className="w-full px-3 py-2 border border-input bg-background rounded-md text-foreground"
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                          <option value="geral">Informações Gerais</option>
                          <option value="suporte">Suporte Técnico</option>
                          <option value="pedagogico">Suporte Pedagógico</option>
                          <option value="comercial">Informações Comerciais</option>
                          <option value="parceria">Parcerias</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Assunto *</label>
                      <Input
                        placeholder="Como podemos ajudar?"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Mensagem *</label>
                      <Textarea
                        placeholder="Descreva detalhadamente sua dúvida ou solicitação..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3">
                      Enviar Mensagem
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      * Campos obrigatórios. Respeitamos sua privacidade e não compartilhamos seus dados.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Perguntas Frequentes</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Respostas rápidas para as dúvidas mais comuns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Como funciona o período de teste?</h3>
                <p className="text-muted-foreground text-sm">
                  Oferecemos 7 dias gratuitos para testar todas as funcionalidades da plataforma sem compromisso.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">A plataforma funciona offline?</h3>
                <p className="text-muted-foreground text-sm">
                  Sim! Muitas atividades podem ser baixadas e realizadas offline, sincronizando quando conectar.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Posso cancelar a qualquer momento?</h3>
                <p className="text-muted-foreground text-sm">
                  Sim, não há fidelidade. Pode cancelar sua assinatura a qualquer momento pelo painel de controle.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Há suporte para professores?</h3>
                <p className="text-muted-foreground text-sm">
                  Sim! Oferecemos treinamento e suporte especializado para professores e escolas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
