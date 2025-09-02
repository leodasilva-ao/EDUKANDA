"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Search,
  HelpCircle,
  Video,
  FileText,
  MessageCircle,
  Users,
  Settings,
  Smartphone,
  CreditCard,
} from "lucide-react"
import { useState } from "react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function AjudaPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const categorias = [
    {
      icon: Users,
      title: "Primeiros Passos",
      description: "Como começar a usar a EDUKANDA",
      articles: 12,
      color: "orange",
    },
    {
      icon: Settings,
      title: "Configurações",
      description: "Personalizar sua conta e preferências",
      articles: 8,
      color: "blue",
    },
    {
      icon: Smartphone,
      title: "App Mobile",
      description: "Usar a EDUKANDA no seu smartphone",
      articles: 6,
      color: "green",
    },
    {
      icon: CreditCard,
      title: "Pagamentos",
      description: "Planos, faturas e pagamentos",
      articles: 5,
      color: "purple",
    },
  ]

  const artigos = [
    {
      title: "Como criar uma conta na EDUKANDA",
      category: "Primeiros Passos",
      views: "2.5k visualizações",
      time: "3 min de leitura",
    },
    {
      title: "Configurar perfil do aluno",
      category: "Configurações",
      views: "1.8k visualizações",
      time: "5 min de leitura",
    },
    {
      title: "Baixar e instalar o app mobile",
      category: "App Mobile",
      views: "3.2k visualizações",
      time: "2 min de leitura",
    },
    {
      title: "Entender os relatórios de progresso",
      category: "Primeiros Passos",
      views: "1.5k visualizações",
      time: "4 min de leitura",
    },
    {
      title: "Alterar plano de assinatura",
      category: "Pagamentos",
      views: "900 visualizações",
      time: "3 min de leitura",
    },
    {
      title: "Resolver problemas de conexão",
      category: "App Mobile",
      views: "1.2k visualizações",
      time: "6 min de leitura",
    },
  ]

  const tutoriais = [
    {
      title: "Tour pela Plataforma",
      description: "Conheça todas as funcionalidades principais",
      duration: "8 min",
      thumbnail: "🎯",
    },
    {
      title: "Como a IA Personaliza o Ensino",
      description: "Entenda como funciona nossa tecnologia",
      duration: "12 min",
      thumbnail: "🧠",
    },
    {
      title: "Acompanhar Progresso do Filho",
      description: "Para pais: como monitorar o desenvolvimento",
      duration: "6 min",
      thumbnail: "👨‍👩‍👧‍👦",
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
            Central de <span className="text-shimmer">Ajuda</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Encontre respostas, tutoriais e suporte para aproveitar ao máximo a EDUKANDA
          </p>

          {/* Barra de Pesquisa */}
          <div className="max-w-2xl mx-auto relative animate-fadeInUp animation-delay-400">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Pesquisar na central de ajuda..."
              className="pl-12 py-4 text-lg bg-card border-border"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-600 hover:bg-orange-700"
              onClick={() => handleAlert(`Pesquisando por: ${searchTerm}... 🔍`)}
            >
              Pesquisar
            </Button>
          </div>
        </div>
      </section>

      {/* Categorias de Ajuda */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Categorias de Ajuda</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Navegue pelas categorias para encontrar o que precisa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categorias.map((categoria, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 100}>
                <Card
                  className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition"
                  onClick={() => handleAlert(`Explorando ${categoria.title}... 📚`)}
                >
                  <CardContent className="p-8 text-center">
                    <div
                      className={`w-16 h-16 bg-${categoria.color}-100 dark:bg-${categoria.color}-900/30 rounded-full flex items-center justify-center mx-auto mb-6`}
                    >
                      <categoria.icon
                        className={`h-8 w-8 text-${categoria.color}-600 dark:text-${categoria.color}-400`}
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{categoria.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{categoria.description}</p>
                    <div className="text-xs text-muted-foreground">{categoria.articles} artigos</div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Artigos Populares */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Artigos Mais Populares</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Os artigos mais acessados pelos nossos utilizadores
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artigos.map((artigo, index) => (
              <AnimatedSection key={index} animation="slideInLeft" delay={index * 100}>
                <Card
                  className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition"
                  onClick={() => handleAlert(`Lendo: ${artigo.title}... 📖`)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <FileText className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-2" />
                      <span className="text-xs text-muted-foreground bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded">
                        {artigo.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{artigo.title}</h3>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>{artigo.views}</span>
                      <span>{artigo.time}</span>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tutoriais em Vídeo */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Tutoriais em Vídeo</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Aprenda visualmente com nossos tutoriais passo a passo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tutoriais.map((tutorial, index) => (
              <AnimatedSection key={index} animation="zoomIn" delay={index * 200}>
                <Card
                  className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition"
                  onClick={() => handleAlert(`Reproduzindo: ${tutorial.title}... 🎥`)}
                >
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-orange-100 to-green-100 dark:from-orange-900/30 dark:to-green-900/30 rounded-t-lg flex items-center justify-center text-6xl">
                      {tutorial.thumbnail}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center mb-2">
                        <Video className="h-4 w-4 text-green-600 dark:text-green-400 mr-2" />
                        <span className="text-xs text-muted-foreground">{tutorial.duration}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{tutorial.title}</h3>
                      <p className="text-muted-foreground text-sm">{tutorial.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Ainda Precisa de Ajuda */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ainda Precisa de Ajuda?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Nossa equipe de suporte está sempre pronta para ajudar
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8 text-center">
                <MessageCircle className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Chat ao Vivo</h3>
                <p className="text-muted-foreground text-sm mb-4">Fale conosco em tempo real</p>
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => handleAlert("Iniciando chat ao vivo... 💬")}
                >
                  Iniciar Chat
                </Button>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8 text-center">
                <HelpCircle className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Enviar Ticket</h3>
                <p className="text-muted-foreground text-sm mb-4">Descreva seu problema detalhadamente</p>
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleAlert("Abrindo formulário de ticket... 🎫")}
                >
                  Criar Ticket
                </Button>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Comunidade</h3>
                <p className="text-muted-foreground text-sm mb-4">Participe do fórum da comunidade</p>
                <Button
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => handleAlert("Abrindo fórum da comunidade... 👥")}
                >
                  Ir ao Fórum
                </Button>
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
