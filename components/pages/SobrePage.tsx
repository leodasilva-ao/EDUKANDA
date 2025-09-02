"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Heart, Lightbulb } from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function SobrePage() {
  const handleAlert = (message: string) => {
    alert(message)
  }

  const navigateToHistory = () => {
    window.location.href = "/nossa-historia"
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
            Sobre a <span className="text-shimmer">EDUKANDA</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Conheça nossa história, missão e a equipe que está revolucionando a educação em Angola
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <AnimatedSection animation="fadeInUp">
        <section className="py-20 section-bg">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-6">Nossa História</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  A EDUKANDA nasceu em 2023 do sonho de três educadores angolanos que acreditavam que cada criança
                  merece uma educação personalizada e de qualidade. Inspirados pelos desafios enfrentados nas salas de
                  aula tradicionais, decidimos usar a tecnologia para criar soluções inovadoras.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Começamos com uma pequena equipe de desenvolvedores e pedagogos, trabalhando incansavelmente para
                  criar uma plataforma que pudesse se adaptar ao ritmo único de cada estudante angolano.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">2023</div>
                    <div className="text-sm text-muted-foreground">Fundação</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">10K+</div>
                    <div className="text-sm text-muted-foreground">Alunos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">500+</div>
                    <div className="text-sm text-muted-foreground">Professores</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/african-children-classroom.png"
                  alt="História da EDUKANDA"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Missão, Visão e Valores */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Missão, Visão e Valores</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Missão</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Democratizar o acesso a uma educação personalizada e de qualidade em Angola, usando inteligência
                  artificial para criar caminhos únicos de aprendizagem.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Visão</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ser a principal plataforma educacional de Angola, reconhecida pela inovação e pelo impacto positivo na
                  vida de milhões de estudantes.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Valores</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Inovação, inclusão, excelência educacional, respeito à cultura angolana e compromisso com o
                  desenvolvimento do país.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Equipe */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Nossa Equipe</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Conheça as pessoas apaixonadas que tornam a EDUKANDA possível
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white font-bold">AM</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Ana Mateus</h3>
                <p className="text-orange-600 dark:text-orange-400 mb-4">CEO & Fundadora</p>
                <p className="text-muted-foreground text-sm">
                  Pedagoga com 15 anos de experiência, especialista em educação personalizada e tecnologia educacional.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white font-bold">JS</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">João Santos</h3>
                <p className="text-green-600 dark:text-green-400 mb-4">CTO</p>
                <p className="text-muted-foreground text-sm">
                  Engenheiro de software especializado em IA e machine learning, com experiência em plataformas
                  educacionais.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white font-bold">MF</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Maria Fernandes</h3>
                <p className="text-purple-600 dark:text-purple-400 mb-4">Diretora Pedagógica</p>
                <p className="text-muted-foreground text-sm">
                  Especialista em currículo angolano e metodologias de ensino adaptativo, com foco na cultura local.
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
