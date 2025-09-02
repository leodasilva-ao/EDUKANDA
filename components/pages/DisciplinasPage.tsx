"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calculator, FileText, Microscope, Globe, BookOpen, Palette, Music, Dumbbell, Brain } from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function DisciplinasPage() {
  const disciplinas = [
    {
      icon: Calculator,
      title: "Matemática",
      description: "Desde aritmética básica até cálculo avançado",
      color: "blue",
      topics: ["Aritmética", "Álgebra", "Geometria", "Estatística", "Cálculo"],
      nivel: "1º ao 12º ano",
      exercicios: "2.500+",
    },
    {
      icon: FileText,
      title: "Português",
      description: "Língua portuguesa com foco na cultura angolana",
      color: "green",
      topics: ["Gramática", "Literatura", "Redação", "Interpretação", "Oralidade"],
      nivel: "1º ao 12º ano",
      exercicios: "1.800+",
    },
    {
      icon: Microscope,
      title: "Ciências",
      description: "Biologia, Física e Química integradas",
      color: "orange",
      topics: ["Biologia", "Física", "Química", "Ciências da Terra", "Ecologia"],
      nivel: "5º ao 12º ano",
      exercicios: "1.200+",
    },
    {
      icon: Globe,
      title: "Geografia",
      description: "Geografia de Angola e do mundo",
      color: "teal",
      topics: ["Geografia Física", "Geografia Humana", "Cartografia", "Angola", "África"],
      nivel: "6º ao 12º ano",
      exercicios: "800+",
    },
    {
      icon: BookOpen,
      title: "História",
      description: "História de Angola, África e mundial",
      color: "purple",
      topics: ["História de Angola", "História de África", "História Mundial", "Pré-História", "Contemporânea"],
      nivel: "6º ao 12º ano",
      exercicios: "600+",
    },
    {
      icon: Palette,
      title: "Educação Visual",
      description: "Arte e expressão visual angolana",
      color: "pink",
      topics: ["Desenho", "Pintura", "Arte Angolana", "Design", "Expressão"],
      nivel: "1º ao 9º ano",
      exercicios: "400+",
    },
    {
      icon: Music,
      title: "Educação Musical",
      description: "Música tradicional e contemporânea",
      color: "yellow",
      topics: ["Música Tradicional", "Instrumentos", "Teoria Musical", "Kuduro", "Semba"],
      nivel: "1º ao 9º ano",
      exercicios: "300+",
    },
    {
      icon: Dumbbell,
      title: "Educação Física",
      description: "Atividade física e desportos",
      color: "red",
      topics: ["Atletismo", "Futebol", "Basquetebol", "Saúde", "Nutrição"],
      nivel: "1º ao 12º ano",
      exercicios: "200+",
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
            <span className="text-shimmer">Disciplinas</span> Disponíveis
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Explore todas as matérias disponíveis na plataforma EDUKANDA, adaptadas ao currículo angolano
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-card px-4 py-2 rounded-full border">
              <span className="text-sm text-muted-foreground">📚 8 Disciplinas</span>
            </div>
            <div className="bg-card px-4 py-2 rounded-full border">
              <span className="text-sm text-muted-foreground">🎯 6.900+ Exercícios</span>
            </div>
            <div className="bg-card px-4 py-2 rounded-full border">
              <span className="text-sm text-muted-foreground">📖 Currículo Angolano</span>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplinas Grid */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {disciplinas.map((disciplina, index) => (
              <AnimatedSection key={index} animation="zoomIn" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer theme-transition h-full">
                  <CardContent className="p-6">
                    <div
                      className={`w-16 h-16 bg-${disciplina.color}-100 dark:bg-${disciplina.color}-900/30 rounded-full flex items-center justify-center mb-4`}
                    >
                      <disciplina.icon
                        className={`h-8 w-8 text-${disciplina.color}-600 dark:text-${disciplina.color}-400`}
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{disciplina.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{disciplina.description}</p>

                    <div className="space-y-3">
                      <div>
                        <span className="text-xs font-medium text-muted-foreground">NÍVEL:</span>
                        <p className="text-sm text-foreground">{disciplina.nivel}</p>
                      </div>

                      <div>
                        <span className="text-xs font-medium text-muted-foreground">EXERCÍCIOS:</span>
                        <p className="text-sm text-foreground">{disciplina.exercicios}</p>
                      </div>

                      <div>
                        <span className="text-xs font-medium text-muted-foreground">TÓPICOS:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {disciplina.topics.slice(0, 3).map((topic, idx) => (
                            <span
                              key={idx}
                              className={`text-xs px-2 py-1 bg-${disciplina.color}-100 dark:bg-${disciplina.color}-900/30 text-${disciplina.color}-700 dark:text-${disciplina.color}-300 rounded`}
                            >
                              {topic}
                            </span>
                          ))}
                          {disciplina.topics.length > 3 && (
                            <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded">
                              +{disciplina.topics.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button
                      className={`w-full mt-4 bg-${disciplina.color}-500 hover:bg-${disciplina.color}-600 text-white`}
                      onClick={() => handleAlert(`Explorando ${disciplina.title}... 📚`)}
                    >
                      Explorar Disciplina
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Nossa Metodologia</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Como adaptamos cada disciplina ao contexto angolano
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Contextualização Local</h3>
                <p className="text-muted-foreground">
                  Todos os exemplos e exercícios são adaptados à realidade angolana, usando referências culturais e
                  geográficas familiares aos alunos.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Currículo Oficial</h3>
                <p className="text-muted-foreground">
                  Seguimos rigorosamente o currículo oficial do Ministério da Educação de Angola, garantindo alinhamento
                  com os objetivos educacionais nacionais.
                </p>
              </CardContent>
            </Card>

            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Brain className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Aprendizagem Adaptativa</h3>
                <p className="text-muted-foreground">
                  A IA identifica as dificuldades específicas de cada aluno em cada disciplina e ajusta o conteúdo para
                  maximizar o aprendizado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Comece a Aprender Hoje</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Escolha sua disciplina favorita e descubra como a IA pode personalizar seu aprendizado
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white px-8 py-4 text-lg"
              onClick={() => handleAlert("Redirecionando para cadastro... 🚀")}
            >
              Começar Gratuitamente
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleAlert("Abrindo demonstração... 🎬")}>
              Ver Demonstração
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
