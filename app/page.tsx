"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BookOpen, Brain, Users, Zap, Star, Mail, Phone, MapPin, Play, CheckCircle } from "lucide-react"
import Image from "next/image"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"

export default function EdukandaWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showDemo, setShowDemo] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simular envio do formulário
    setTimeout(() => {
      setFormSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
      setTimeout(() => setFormSubmitted(false), 5000)
    }, 1000)
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simular inscrição na newsletter
    setTimeout(() => {
      setNewsletterSubmitted(true)
      setNewsletterEmail("")
      setTimeout(() => setNewsletterSubmitted(false), 5000)
    }, 1000)
  }

  const startAIDemo = () => {
    setShowDemo(true)
    // Simular demonstração da IA
    setTimeout(() => {
      alert("Demonstração da IA: A plataforma analisou o seu perfil e criou um plano de estudos personalizado! 🎯")
      setShowDemo(false)
    }, 2000)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <FloatingElements />
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section id="inicio" className="py-20 px-4 hero-gradient">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fadeInUp">
              Educação Personalizada com{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-green-600 text-shimmer">
                Inteligência Artificial
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fadeInUp animation-delay-200">
              A primeira plataforma angolana que usa IA adaptativa para criar um caminho único de aprendizagem para cada
              estudante. Combinamos OpenAI e Gemini para oferecer uma experiência educacional verdadeiramente
              personalizada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeInUp animation-delay-400">
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-8 py-4 text-lg"
                onClick={startAIDemo}
                disabled={showDemo}
              >
                <Brain className="mr-2 h-5 w-5" />
                {showDemo ? "Analisando..." : "Experimentar IA Adaptativa"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50 dark:border-green-400 dark:text-green-400 dark:hover:bg-green-950 px-8 py-4 text-lg bg-transparent"
                onClick={() => {
                  alert("Iniciando demonstração interativa... 🎬")
                  setTimeout(() => {
                    alert(
                      "Demonstração: Veja como a IA cria exercícios personalizados baseados no desempenho do aluno!",
                    )
                  }, 1500)
                }}
              >
                <Play className="mr-2 h-5 w-5" />
                Ver Demonstração
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fadeInUp animation-delay-600">
              <Card
                className="bg-card border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-slideInLeft cursor-pointer theme-transition"
                onClick={() => alert("IA Adaptativa: Nossa tecnologia aprende com cada interação do aluno! 🧠")}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">IA Adaptativa</h3>
                  <p className="text-muted-foreground">Tecnologia que se adapta ao ritmo e estilo de cada aluno</p>
                </CardContent>
              </Card>
              <Card
                className="bg-card border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-slideInLeft cursor-pointer theme-transition"
                onClick={() => alert("Conteúdo Angolano: Exemplos com baobás, kuduro e nossa rica cultura! 🇦🇴")}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">Conteúdo Angolano</h3>
                  <p className="text-muted-foreground">Materiais adaptados à realidade e cultura angolana</p>
                </CardContent>
              </Card>
              <Card
                className="bg-card border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-slideInLeft cursor-pointer theme-transition"
                onClick={() => alert("Feedback Instantâneo: Correções em tempo real para aprender melhor! ⚡")}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">Feedback Instantâneo</h3>
                  <p className="text-muted-foreground">Correções e sugestões em tempo real para melhor aprendizagem</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nós */}
      <AnimatedSection animation="fadeInUp" delay={200}>
        <section id="sobre" className="py-20 section-bg">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-6 animate-slideInLeft">
                  Nossa Missão: Personalizar o Ensino em Angola
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  A EDUKANDA nasceu do sonho de democratizar uma educação de qualidade em Angola. Acreditamos que cada
                  criança tem um potencial único e merece um caminho de aprendizagem que respeite seu ritmo, suas
                  dificuldades e suas conquistas.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Usando inteligência artificial de ponta, criamos uma experiência educacional que se adapta a cada
                  estudante, oferecendo exercícios personalizados, planos de estudo dinâmicos e feedback constante para
                  garantir que nenhuma criança fique para trás.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div
                    className="text-center cursor-pointer hover:bg-orange-50 p-4 rounded-lg transition-colors"
                    onClick={() => alert("10.000+ alunos já estão aprendendo com a EDUKANDA! 🎓")}
                  >
                    <div className="text-3xl font-bold text-orange-600 mb-2">10,000+</div>
                    <div className="text-muted-foreground">Alunos Ativos</div>
                  </div>
                  <div
                    className="text-center cursor-pointer hover:bg-green-50 p-4 rounded-lg transition-colors"
                    onClick={() => alert("500+ professores confiam na nossa plataforma! 👨‍🏫")}
                  >
                    <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                    <div className="text-muted-foreground">Professores</div>
                  </div>
                </div>
                <Button
                  className="mt-8 bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white"
                  onClick={() => {
                    // Navegar para a página Nossa História
                    window.location.href = "/nossa-historia"
                  }}
                >
                  Conhecer Nossa História
                </Button>
              </div>
              <div className="relative">
                <Image
                  src="/african-children-classroom.png"
                  alt="Crianças angolanas aprendendo com tecnologia"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl cursor-pointer hover:scale-105 transition-transform duration-500 animate-slideInRight"
                  onClick={() => alert("Veja mais fotos dos nossos alunos em ação! 📸")}
                />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-20 animate-float"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-20 animate-float animation-delay-400"></div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Funcionalidades */}
      <AnimatedSection animation="slideInLeft" delay={400}>
        <section id="funcionalidades" className="py-20 hero-bg">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Funcionalidades que Fazem a Diferença</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Nossa plataforma combina o melhor da tecnologia com a sabedoria pedagógica para criar uma experiência de
                aprendizagem única e eficaz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card
                className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-500 cursor-pointer hover:scale-105 hover:-translate-y-2 animate-bounceIn theme-transition"
                onClick={() =>
                  alert("Exercícios Personalizados: A IA cria questões únicas baseadas no seu desempenho! 🎯")
                }
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                    <Brain className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Exercícios Personalizados</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A IA gera exercícios únicos baseados no nível e dificuldades específicas de cada aluno, garantindo
                    que o desafio seja sempre adequado.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500 cursor-pointer hover:scale-105 hover:-translate-y-2 animate-bounceIn theme-transition"
                onClick={() => alert("Planos Dinâmicos: Seu cronograma se adapta automaticamente ao seu progresso! 📅")}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <BookOpen className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Planos de Estudo Dinâmicos</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Cronogramas que se ajustam automaticamente ao progresso do aluno, priorizando áreas que precisam de
                    mais atenção.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-500 cursor-pointer hover:scale-105 hover:-translate-y-2 animate-bounceIn theme-transition"
                onClick={() => alert("Feedback Instantâneo: Aprenda com seus erros na hora! ⚡")}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <Zap className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Feedback em Tempo Real</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Correções instantâneas com explicações detalhadas ajudam o aluno a entender seus erros e aprender na
                    hora.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-purple-500 cursor-pointer hover:scale-105 hover:-translate-y-2 animate-bounceIn theme-transition"
                onClick={() => alert("Acompanhamento Familiar: Pais sempre informados sobre o progresso! 👨‍👩‍👧‍👦")}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Acompanhamento Familiar</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Pais e responsáveis recebem relatórios detalhados sobre o progresso e podem acompanhar a jornada
                    educacional dos filhos.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-red-500 cursor-pointer hover:scale-105 hover:-translate-y-2 animate-bounceIn theme-transition"
                onClick={() => alert("Gamificação: Aprender nunca foi tão divertido! 🎮")}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                    <Star className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Gamificação</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Sistema de pontos, medalhas e desafios que torna o aprendizado mais divertido e motivador para as
                    crianças.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="card-bg shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-yellow-500 cursor-pointer hover:scale-105 hover:-translate-y-2 animate-bounceIn theme-transition"
                onClick={() => alert("Conteúdo Cultural: Aprenda com exemplos da nossa terra! 🇦🇴")}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                    <BookOpen className="h-8 w-8 text-yellow-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Conteúdo Cultural</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Exercícios e exemplos que valorizam a cultura angolana, tornando o aprendizado mais próximo da
                    realidade dos alunos.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Disciplinas */}
      <section id="disciplinas" className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Disciplinas Disponíveis</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Começamos com as disciplinas fundamentais e estamos sempre expandindo nosso catálogo para oferecer uma
              educação completa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer hover-lift animate-zoomIn animation-delay-200 theme-transition"
              onClick={() => alert("Matemática: Desde tabuada até equações complexas, tudo personalizado! 🔢")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white font-bold">∑</span>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Matemática</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Desde operações básicas até álgebra avançada, com exercícios que se adaptam ao nível de cada aluno e
                  exemplos do dia a dia angolano.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Aritmética básica</li>
                  <li>• Geometria</li>
                  <li>• Álgebra</li>
                  <li>• Estatística</li>
                </ul>
                <Button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white">Explorar Matemática</Button>
              </CardContent>
            </Card>

            <Card
              className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer hover-lift animate-zoomIn animation-delay-400 theme-transition"
              onClick={() => alert("Português: Aprenda nossa língua com literatura angolana! 📚")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white font-bold">Aa</span>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Português</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Desenvolvimento da língua portuguesa com foco na realidade angolana, incluindo literatura local e
                  expressões culturais.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Gramática</li>
                  <li>• Interpretação de texto</li>
                  <li>• Redação</li>
                  <li>• Literatura angolana</li>
                </ul>
                <Button className="mt-4 bg-green-500 hover:bg-green-600 text-white">Explorar Português</Button>
              </CardContent>
            </Card>

            <Card
              className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer hover-lift animate-zoomIn animation-delay-600 theme-transition"
              onClick={() => alert("Ciências: Descubra os segredos da natureza angolana! 🔬")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white font-bold">🔬</span>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Ciências</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Exploração do mundo natural com experimentos virtuais e exemplos da rica biodiversidade e recursos
                  naturais de Angola.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Biologia</li>
                  <li>• Física básica</li>
                  <li>• Química</li>
                  <li>• Ciências da Terra</li>
                </ul>
                <Button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white">Explorar Ciências</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testemunhos */}
      <section id="testemunhos" className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">O Que Dizem Nossos Utilizadores</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Histórias reais de transformação educacional em Angola
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
              className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer hover-lift animate-rotateIn theme-transition"
              onClick={() => alert('Maria Fernandes: "A minha filha agora adora matemática!" 💕')}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "A EDUKANDA mudou completamente a forma como a minha filha estuda. Ela agora tem mais confiança em
                  matemática e os exercícios são mesmo do nível dela. É bué fixe!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold">MF</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Maria Fernandes</div>
                    <div className="text-sm text-muted-foreground">Mãe de aluna, Luanda</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer hover-lift animate-rotateIn theme-transition"
              onClick={() => alert('Professor João: "Ferramenta fantástica para acompanhar os alunos!" 👨‍🏫')}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "Como professor, vejo a diferença que a plataforma faz. Os meus alunos estão mais motivados e consigo
                  acompanhar melhor o progresso de cada um. É uma ferramenta fantástica!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold">JS</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">João Silva</div>
                    <div className="text-sm text-muted-foreground">Professor, Benguela</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="card-bg shadow-lg hover:shadow-xl transition-all cursor-pointer hover-lift animate-rotateIn theme-transition"
              onClick={() => alert('Ana Costa: "Adoro estudar na EDUKANDA!" 🎓')}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "Adoro estudar na EDUKANDA! Os exercícios são divertidos e quando erro, a plataforma explica-me tudo
                  direitinho. Já melhorei muito em português!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold">AC</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Ana Costa</div>
                    <div className="text-sm text-muted-foreground">Aluna, 12 anos, Huambo</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-3"
              onClick={() => alert("Veja mais depoimentos dos nossos utilizadores! 📝")}
            >
              Ver Mais Testemunhos
            </Button>
          </div>
        </div>
      </section>

      {/* Contactos */}
      <section id="contactos" className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Entre em Contacto Connosco</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tem dúvidas? Quer saber mais sobre a EDUKANDA? Estamos aqui para ajudar e ouvir as suas sugestões.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Informações de Contacto</h3>

              <div className="space-y-6">
                <div
                  className="flex items-center cursor-pointer hover:bg-orange-50 p-4 rounded-lg transition-colors"
                  onClick={() => alert("Ligando para +244 923 456 789... 📞")}
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                    <Phone className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Telefone</div>
                    <div className="text-muted-foreground">+244 923 456 789</div>
                  </div>
                </div>

                <div
                  className="flex items-center cursor-pointer hover:bg-green-50 p-4 rounded-lg transition-colors"
                  onClick={() => alert("Abrindo cliente de email para contacto@edukanda.ao... 📧")}
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Email</div>
                    <div className="text-muted-foreground">contacto@edukanda.ao</div>
                  </div>
                </div>

                <div
                  className="flex items-center cursor-pointer hover:bg-blue-50 p-4 rounded-lg transition-colors"
                  onClick={() => alert("Abrindo localização no mapa... 🗺️")}
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Endereço</div>
                    <div className="text-muted-foreground">
                      Rua da Educação, 123
                      <br />
                      Luanda, Angola
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-foreground mb-4">Horário de Atendimento</h4>
                <div className="text-muted-foreground bg-slate-50 p-4 rounded-lg">
                  <div>Segunda a Sexta: 8h00 - 18h00</div>
                  <div>Sábado: 9h00 - 13h00</div>
                  <div>Domingo: Fechado</div>
                </div>
              </div>
            </div>

            <Card className="card-bg shadow-lg animate-slideInRight theme-transition">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-6">Envie-nos uma Mensagem</h3>
                {formSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-green-600 mb-2">Mensagem Enviada!</h4>
                    <p className="text-muted-foreground">Obrigado pelo seu contacto. Responderemos em breve!</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                        <Input
                          placeholder="Seu nome completo"
                          className="border-slate-300"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          className="border-slate-300"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Assunto</label>
                      <Input
                        placeholder="Como podemos ajudar?"
                        className="border-slate-300"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Mensagem</label>
                      <Textarea
                        placeholder="Conte-nos mais sobre sua dúvida ou sugestão..."
                        rows={5}
                        className="border-slate-300"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3">
                      Enviar Mensagem
                    </Button>
                  </form>
                )}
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
