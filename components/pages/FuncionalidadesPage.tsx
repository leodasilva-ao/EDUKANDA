"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, Users, Zap, BarChart3, Shield, Smartphone, Globe, Clock, Gamepad2 } from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function FuncionalidadesPage() {
  const funcionalidades = [
    {
      icon: Brain,
      title: "IA Adaptativa",
      description: "Algoritmos avançados que se adaptam ao estilo de aprendizagem de cada aluno",
      color: "orange",
      features: ["Análise de padrões de aprendizagem", "Adaptação em tempo real", "Personalização contínua"],
    },
    {
      icon: Zap,
      title: "Feedback Instantâneo",
      description: "Correções e sugestões imediatas para acelerar o aprendizado",
      color: "blue",
      features: ["Correção automática", "Explicações detalhadas", "Sugestões de melhoria"],
    },
    {
      icon: BarChart3,
      title: "Análise de Progresso",
      description: "Relatórios detalhados sobre o desempenho e evolução do aluno",
      color: "green",
      features: ["Gráficos de progresso", "Relatórios semanais", "Métricas de desempenho"],
    },
    {
      icon: Users,
      title: "Colaboração Familiar",
      description: "Ferramentas para pais acompanharem a jornada educacional dos filhos",
      color: "purple",
      features: ["Dashboard para pais", "Notificações de progresso", "Comunicação com professores"],
    },
    {
      icon: Gamepad2,
      title: "Gamificação",
      description: "Sistema de pontos, medalhas e desafios para motivar o aprendizado",
      color: "red",
      features: ["Sistema de pontos", "Medalhas e conquistas", "Desafios semanais"],
    },
    {
      icon: Shield,
      title: "Segurança e Privacidade",
      description: "Proteção total dos dados dos alunos com criptografia avançada",
      color: "indigo",
      features: ["Criptografia de dados", "Conformidade LGPD", "Acesso controlado"],
    },
    {
      icon: Smartphone,
      title: "Multiplataforma",
      description: "Acesso em qualquer dispositivo - computador, tablet ou smartphone",
      color: "teal",
      features: ["App mobile nativo", "Interface responsiva", "Sincronização em nuvem"],
    },
    {
      icon: Globe,
      title: "Conteúdo Localizado",
      description: "Materiais adaptados à realidade e cultura angolana",
      color: "yellow",
      features: ["Exemplos locais", "Literatura angolana", "Contexto cultural"],
    },
    {
      icon: Clock,
      title: "Estudo Flexível",
      description: "Aprenda no seu próprio ritmo, a qualquer hora e lugar",
      color: "pink",
      features: ["Horários flexíveis", "Modo offline", "Pausar e retomar"],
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
            <span className="text-shimmer">Funcionalidades</span> Avançadas
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Descubra todas as ferramentas e recursos que fazem da EDUKANDA a plataforma educacional mais completa de
            Angola
          </p>
        </div>
      </section>

      {/* Funcionalidades Principais */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {funcionalidades.map((func, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer theme-transition">
                  <CardContent className="p-8">
                    <div
                      className={`w-16 h-16 bg-${func.color}-100 dark:bg-${func.color}-900/30 rounded-full flex items-center justify-center mb-6`}
                    >
                      <func.icon className={`h-8 w-8 text-${func.color}-600 dark:text-${func.color}-400`} />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-4">{func.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{func.description}</p>
                    <ul className="space-y-2">
                      {func.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <div className={`w-2 h-2 bg-${func.color}-500 rounded-full mr-3`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Como Funciona a IA Adaptativa</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Entenda o processo por trás da personalização do ensino
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Análise Inicial</h3>
              <p className="text-muted-foreground text-sm">
                A IA avalia o nível atual do aluno através de testes diagnósticos
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Personalização</h3>
              <p className="text-muted-foreground text-sm">
                Cria um plano de estudos único baseado no perfil do estudante
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Adaptação</h3>
              <p className="text-muted-foreground text-sm">Ajusta continuamente baseado no desempenho e progresso</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                4
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Otimização</h3>
              <p className="text-muted-foreground text-sm">Melhora constantemente para maximizar o aprendizado</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Pronto para Experimentar?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de alunos que já estão aprendendo de forma personalizada
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white px-8 py-4 text-lg"
            onClick={() => handleAlert("Redirecionando para cadastro... 🚀")}
          >
            Começar Agora Gratuitamente
          </Button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
