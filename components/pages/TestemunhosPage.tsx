"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, Users, TrendingUp, Award } from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function TestemunhosPage() {
  const testemunhos = [
    {
      nome: "Maria Fernandes",
      papel: "Mãe de aluna",
      local: "Luanda",
      avatar: "MF",
      rating: 5,
      texto:
        "A EDUKANDA mudou completamente a forma como a minha filha estuda. Ela agora tem mais confiança em matemática e os exercícios são mesmo do nível dela. É bué fixe!",
      destaque: "Melhoria em Matemática",
      tempo: "Usando há 6 meses",
    },
    {
      nome: "João Silva",
      papel: "Professor",
      local: "Benguela",
      avatar: "JS",
      rating: 5,
      texto:
        "Como professor, vejo a diferença que a plataforma faz. Os meus alunos estão mais motivados e consigo acompanhar melhor o progresso de cada um. É uma ferramenta fantástica!",
      destaque: "Ferramenta Pedagógica",
      tempo: "Usando há 1 ano",
    },
    {
      nome: "Ana Costa",
      papel: "Aluna, 12 anos",
      local: "Huambo",
      avatar: "AC",
      rating: 5,
      texto:
        "Adoro estudar na EDUKANDA! Os exercícios são divertidos e quando erro, a plataforma explica-me tudo direitinho. Já melhorei muito em português!",
      destaque: "Progresso em Português",
      tempo: "Usando há 4 meses",
    },
    {
      nome: "Carlos Mendes",
      papel: "Pai de aluno",
      local: "Lobito",
      avatar: "CM",
      rating: 5,
      texto:
        "O meu filho estava com dificuldades em ciências. Com a EDUKANDA, ele conseguiu recuperar e agora até gosta da matéria. Os relatórios para pais são muito úteis.",
      destaque: "Recuperação em Ciências",
      tempo: "Usando há 8 meses",
    },
    {
      nome: "Professora Lúcia",
      papel: "Professora de Matemática",
      local: "Cabinda",
      avatar: "PL",
      rating: 5,
      texto:
        "A personalização é impressionante. Cada aluno recebe exercícios adequados ao seu nível. Isso me permite focar mais no apoio individual durante as aulas.",
      destaque: "Personalização Eficaz",
      tempo: "Usando há 2 anos",
    },
    {
      nome: "Pedro Augusto",
      papel: "Aluno, 15 anos",
      local: "Malanje",
      avatar: "PA",
      rating: 5,
      texto:
        "Antes odiava estudar, mas a EDUKANDA tornou tudo mais interessante. Os jogos e medalhas me motivam a continuar. Já sou o melhor da turma em geografia!",
      destaque: "Motivação e Gamificação",
      tempo: "Usando há 5 meses",
    },
    {
      nome: "Directora Esperança",
      papel: "Directora de Escola",
      local: "Namibe",
      avatar: "DE",
      rating: 5,
      texto:
        "Implementamos a EDUKANDA na nossa escola e os resultados são visíveis. Os alunos estão mais engajados e as notas melhoraram significativamente.",
      destaque: "Melhoria Escolar",
      tempo: "Usando há 1.5 anos",
    },
    {
      nome: "Beatriz Santos",
      papel: "Mãe de gémeos",
      local: "Uíge",
      avatar: "BS",
      rating: 5,
      texto:
        "Tenho gémeos com estilos de aprendizagem diferentes. A EDUKANDA consegue adaptar-se a cada um deles. É incrível como a tecnologia pode personalizar tanto!",
      destaque: "Adaptação Individual",
      tempo: "Usando há 7 meses",
    },
    {
      nome: "Professor Miguel",
      papel: "Professor de Português",
      local: "Cuando Cubango",
      avatar: "PM",
      rating: 5,
      texto:
        "A integração da cultura angolana nos exercícios é fantástica. Os alunos conectam-se mais com o conteúdo quando veem exemplos da nossa realidade.",
      destaque: "Contextualização Cultural",
      tempo: "Usando há 10 meses",
    },
  ]

  const estatisticas = [
    { numero: "98%", label: "Satisfação dos Pais", icon: Users },
    { numero: "95%", label: "Melhoria nas Notas", icon: TrendingUp },
    { numero: "4.9/5", label: "Avaliação Média", icon: Star },
    { numero: "92%", label: "Recomendação", icon: Award },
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
            <span className="text-shimmer">Testemunhos</span> Reais
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Descubra como a EDUKANDA está transformando a educação em Angola através das palavras de quem usa
          </p>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {estatisticas.map((stat, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 100}>
                <Card className="card-bg shadow-lg text-center theme-transition">
                  <CardContent className="p-6">
                    <stat.icon className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-foreground mb-2">{stat.numero}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testemunhos Grid */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">O Que Dizem Nossos Utilizadores</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Histórias reais de transformação educacional em todo o país
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testemunhos.map((testemunho, index) => (
              <AnimatedSection key={index} animation="rotateIn" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mr-4">
                        <span className="text-white font-semibold text-sm">{testemunho.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-foreground">{testemunho.nome}</div>
                        <div className="text-sm text-muted-foreground">{testemunho.papel}</div>
                        <div className="text-xs text-muted-foreground">{testemunho.local}</div>
                      </div>
                    </div>

                    <div className="flex items-center mb-4">
                      {[...Array(testemunho.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    <Quote className="h-6 w-6 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground mb-4 italic leading-relaxed">"{testemunho.texto}"</p>

                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
                        <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 px-2 py-1 rounded">
                          {testemunho.destaque}
                        </span>
                        <span>{testemunho.tempo}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Vídeo Testemunhos */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Vídeo Testemunhos</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ouça diretamente de alguns dos nossos utilizadores mais satisfeitos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((video, index) => (
              <Card
                key={index}
                className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer theme-transition"
              >
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-orange-100 to-green-100 dark:from-orange-900/30 dark:to-green-900/30 rounded-t-lg flex items-center justify-center">
                    <Button
                      size="lg"
                      className="bg-white/80 hover:bg-white text-orange-600 rounded-full w-16 h-16"
                      onClick={() => handleAlert(`Reproduzindo vídeo testemunho ${video}... 🎥`)}
                    >
                      ▶️
                    </Button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Testemunho {video}</h3>
                    <p className="text-muted-foreground text-sm">
                      Veja como a EDUKANDA transformou a experiência educacional
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Junte-se a Milhares de Famílias Satisfeitas</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Comece hoje mesmo e veja a diferença que a educação personalizada pode fazer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white px-8 py-4 text-lg"
              onClick={() => handleAlert("Redirecionando para cadastro... 🚀")}
            >
              Começar Gratuitamente
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleAlert("Entrando em contacto... 📞")}>
              Falar Connosco
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
