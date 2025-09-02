'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Clock, Users, Star, BookOpen, Brain, Smartphone, Settings, ChevronRight, Download } from 'lucide-react'
import { useState } from 'react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { FloatingElements } from '@/components/FloatingElements'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export default function TutoriaisPage() {
  const [selectedCategory, setSelectedCategory] = useState('todos')

  const categorias = [
    { id: 'todos', label: 'Todos os Tutoriais', count: 24 },
    { id: 'primeiros-passos', label: 'Primeiros Passos', count: 8 },
    { id: 'alunos', label: 'Para Alunos', count: 6 },
    { id: 'pais', label: 'Para Pais', count: 5 },
    { id: 'professores', label: 'Para Professores', count: 5 }
  ]

  const tutoriais = [
    {
      id: 1,
      title: "Como Criar Sua Conta na EDUKANDA",
      description: "Passo a passo completo para criar sua conta e começar a usar a plataforma",
      duration: "5:30",
      views: "12.5k",
      rating: 4.9,
      category: "primeiros-passos",
      level: "Iniciante",
      thumbnail: "🚀",
      topics: ["Cadastro", "Verificação", "Primeiro Acesso"]
    },
    {
      id: 2,
      title: "Configurando o Perfil do Aluno",
      description: "Como personalizar o perfil para uma experiência de aprendizado otimizada",
      duration: "8:15",
      views: "9.2k",
      rating: 4.8,
      category: "alunos",
      level: "Iniciante",
      thumbnail: "👤",
      topics: ["Perfil", "Preferências", "Personalização"]
    },
    {
      id: 3,
      title: "Entendendo a IA Adaptativa",
      description: "Como nossa inteligência artificial personaliza o ensino para cada aluno",
      duration: "12:45",
      views: "15.8k",
      rating: 4.9,
      category: "alunos",
      level: "Intermediário",
      thumbnail: "🧠",
      topics: ["IA", "Personalização", "Algoritmos"]
    },
    {
      id: 4,
      title: "Acompanhando o Progresso do Seu Filho",
      description: "Para pais: como monitorar e apoiar o desenvolvimento educacional",
      duration: "10:20",
      views: "8.7k",
      rating: 4.7,
      category: "pais",
      level: "Iniciante",
      thumbnail: "👨‍👩‍👧‍👦",
      topics: ["Relatórios", "Progresso", "Comunicação"]
    },
    {
      id: 5,
      title: "Usando o App Mobile",
      description: "Como baixar, instalar e usar o aplicativo móvel da EDUKANDA",
      duration: "7:40",
      views: "11.3k",
      rating: 4.8,
      category: "primeiros-passos",
      level: "Iniciante",
      thumbnail: "📱",
      topics: ["Mobile", "Download", "Sincronização"]
    },
    {
      id: 6,
      title: "Gamificação e Sistema de Recompensas",
      description: "Como funciona o sistema de pontos, medalhas e conquistas",
      duration: "6:55",
      views: "7.9k",
      rating: 4.6,
      category: "alunos",
      level: "Iniciante",
      thumbnail: "🏆",
      topics: ["Gamificação", "Pontos", "Medalhas"]
    },
    {
      id: 7,
      title: "Integrando a EDUKANDA na Sala de Aula",
      description: "Para professores: como usar a plataforma como ferramenta pedagógica",
      duration: "15:30",
      views: "6.4k",
      rating: 4.9,
      category: "professores",
      level: "Avançado",
      thumbnail: "👨‍🏫",
      topics: ["Pedagogia", "Integração", "Metodologia"]
    },
    {
      id: 8,
      title: "Resolvendo Problemas Técnicos",
      description: "Soluções para os problemas mais comuns da plataforma",
      duration: "9:10",
      views: "5.2k",
      rating: 4.5,
      category: "primeiros-passos",
      level: "Intermediário",
      thumbnail: "🔧",
      topics: ["Troubleshooting", "Suporte", "Soluções"]
    }
  ]

  const tutoriaisDestaque = [
    {
      title: "Tour Completo da Plataforma",
      description: "Conheça todas as funcionalidades em um tour guiado de 20 minutos",
      duration: "20:00",
      thumbnail: "🎯",
      featured: true
    },
    {
      title: "Primeiros Passos para Pais",
      description: "Guia essencial para pais que querem acompanhar o aprendizado dos filhos",
      duration: "15:30",
      thumbnail: "👪",
      featured: true
    },
    {
      title: "Maximizando o Aprendizado com IA",
      description: "Dicas avançadas para aproveitar ao máximo a personalização",
      duration: "18:45",
      thumbnail: "⚡",
      featured: true
    }
  ]

  const filteredTutoriais = selectedCategory === 'todos' 
    ? tutoriais 
    : tutoriais.filter(tutorial => tutorial.category === selectedCategory)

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
            <span className="text-shimmer">Tutoriais</span> EDUKANDA
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Aprenda a usar todas as funcionalidades da plataforma com nossos tutoriais passo a passo
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-card px-4 py-2 rounded-full border">
              <span className="text-sm text-muted-foreground">🎥 24 Tutoriais</span>
            </div>
            <div className="bg-card px-4 py-2 rounded-full border">
              <span className="text-sm text-muted-foreground">⏱️ 3h de conteúdo</span>
            </div>
            <div className="bg-card px-4 py-2 rounded-full border">
              <span className="text-sm text-muted-foreground">⭐ Avaliação 4.8/5</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tutoriais em Destaque */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Tutoriais em Destaque</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Os tutoriais mais importantes para começar sua jornada na EDUKANDA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tutoriaisDestaque.map((tutorial, index) => (
              <AnimatedSection key={index} animation="zoomIn" delay={index * 200}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition relative overflow-hidden">
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-orange-500 text-white">Destaque</Badge>
                  </div>
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-orange-100 to-green-100 dark:from-orange-900/30 dark:to-green-900/30 flex items-center justify-center text-6xl relative">
                      {tutorial.thumbnail}
                      <Button 
                        size="lg" 
                        className="absolute bg-white/90 hover:bg-white text-orange-600 rounded-full w-16 h-16"
                        onClick={() => alert(`Reproduzindo: ${tutorial.title}... 🎥`)}
                      >
                        <Play className="h-6 w-6" />
                      </Button>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center mb-2">
                        <Clock className="h-4 w-4 text-muted-foreground mr-2" />
                        <span className="text-sm text-muted-foreground">{tutorial.duration}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{tutorial.title}</h3>
                      <p className="text-muted-foreground text-sm">{tutorial.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Filtros e Lista de Tutoriais */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Todos os Tutoriais</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore nossa biblioteca completa de tutoriais organizados por categoria
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categorias.map((categoria) => (
              <Button
                key={categoria.id}
                variant={selectedCategory === categoria.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(categoria.id)}
                className={selectedCategory === categoria.id 
                  ? "bg-orange-600 hover:bg-orange-700 text-white" 
                  : "hover:bg-orange-50 dark:hover:bg-orange-950"
                }
              >
                {categoria.label} ({categoria.count})
              </Button>
            ))}
          </div>

          {/* Lista de Tutoriais */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTutoriais.map((tutorial, index) => (
              <AnimatedSection key={tutorial.id} animation="slideInLeft" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition h-full">
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center text-4xl relative">
                      {tutorial.thumbnail}
                      <Button 
                        size="sm" 
                        className="absolute bg-white/90 hover:bg-white text-blue-600 rounded-full w-12 h-12"
                        onClick={() => alert(`Reproduzindo: ${tutorial.title}... 🎥`)}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {tutorial.level}
                        </Badge>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                          {tutorial.rating}
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                        {tutorial.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                        {tutorial.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {tutorial.duration}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {tutorial.views}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {tutorial.topics.slice(0, 2).map((topic, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded">
                            {topic}
                          </span>
                        ))}
                        {tutorial.topics.length > 2 && (
                          <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded">
                            +{tutorial.topics.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Guias Rápidos */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Guias Rápidos</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Documentos PDF para download com instruções passo a passo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Guia de Início Rápido",
                description: "Tudo que precisa saber para começar em 10 minutos",
                pages: "8 páginas",
                downloads: "2.3k",
                icon: BookOpen
              },
              {
                title: "Manual do Professor",
                description: "Como integrar a EDUKANDA na sua metodologia de ensino",
                pages: "24 páginas",
                downloads: "1.8k",
                icon: Users
              },
              {
                title: "Guia para Pais",
                description: "Como acompanhar e apoiar o aprendizado do seu filho",
                pages: "16 páginas",
                downloads: "3.1k",
                icon: Settings
              }
            ].map((guia, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 200}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <guia.icon className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 text-center">{guia.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 text-center">{guia.description}</p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground mb-4">
                      <span>{guia.pages}</span>
                      <span>{guia.downloads} downloads</span>
                    </div>
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => alert(`Baixando ${guia.title}... 📄`)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Baixar PDF
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agora que conhece todos os recursos, comece sua jornada na EDUKANDA
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white px-8 py-4 text-lg"
              onClick={() => alert('Redirecionando para cadastro... 🚀')}
            >
              Criar Conta Gratuita
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => alert('Entrando em contacto... 📞')}
            >
              Falar com Especialista
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
