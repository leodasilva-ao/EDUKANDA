"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Users,
  Award,
  Target,
  Lightbulb,
  MapPin,
  BookOpen,
  Brain,
  Zap,
  Globe,
  Star,
  Quote,
  ArrowRight,
  Play,
  GraduationCap,
} from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Breadcrumbs } from "@/components/Breadcrumbs"

export default function NossaHistoriaPage() {
  const timeline = [
    {
      ano: "2022",
      titulo: "A Ideia Nasce",
      descricao: "Três educadores angolanos identificam a necessidade de personalizar o ensino em Angola",
      detalhes:
        "Ana Mateus, João Santos e Maria Fernandes, frustrados com as limitações do ensino tradicional, começam a sonhar com uma solução tecnológica que pudesse adaptar-se a cada aluno.",
      icone: Lightbulb,
      cor: "yellow",
    },
    {
      ano: "2023",
      titulo: "Fundação da EDUKANDA",
      descricao: "Empresa é oficialmente fundada em Luanda com investimento inicial",
      detalhes:
        "Com um investimento de 500.000 USD de investidores angolanos e internacionais, a EDUKANDA é registrada como empresa de tecnologia educacional.",
      icone: BookOpen,
      cor: "blue",
    },
    {
      ano: "Mar 2023",
      titulo: "Primeira Versão",
      descricao: "Lançamento da versão beta com 100 alunos piloto em Luanda",
      detalhes:
        "Após 8 meses de desenvolvimento, a primeira versão é testada em 3 escolas de Luanda com resultados promissores: 85% de melhoria no desempenho.",
      icone: Zap,
      cor: "orange",
    },
    {
      ano: "Jun 2023",
      titulo: "Expansão Nacional",
      descricao: "Plataforma chega a Benguela, Huambo e Cabinda",
      detalhes:
        "Com o sucesso em Luanda, expandimos para outras províncias, adaptando o conteúdo às realidades locais e dialetos regionais.",
      icone: Globe,
      cor: "green",
    },
    {
      ano: "Set 2023",
      titulo: "IA Avançada",
      descricao: "Implementação de algoritmos de machine learning mais sofisticados",
      detalhes:
        "Parceria com OpenAI e Google permite implementar IA mais avançada, capaz de entender nuances culturais angolanas.",
      icone: Brain,
      cor: "purple",
    },
    {
      ano: "Dez 2023",
      titulo: "10.000 Alunos",
      descricao: "Marco histórico: 10.000 alunos ativos na plataforma",
      detalhes:
        "Atingimos a marca de 10.000 alunos ativos, com presença em todas as 18 províncias de Angola e taxa de satisfação de 96%.",
      icone: Users,
      cor: "red",
    },
    {
      ano: "2024",
      titulo: "Reconhecimento Internacional",
      descricao: "EDUKANDA vence prêmio de Inovação Educacional da UNESCO",
      detalhes:
        "Nossa plataforma é reconhecida internacionalmente como modelo de educação personalizada para países em desenvolvimento.",
      icone: Award,
      cor: "indigo",
    },
    {
      ano: "Futuro",
      titulo: "Expansão Africana",
      descricao: "Planos de levar a EDUKANDA para outros países africanos",
      detalhes:
        "Com o sucesso em Angola, planejamos expandir para Moçambique, Cabo Verde e São Tomé e Príncipe até 2025.",
      icone: Target,
      cor: "teal",
    },
  ]

  const fundadores = [
    {
      nome: "Paula Henriques",
      cargo: "CEO & Co-Fundadora",
      bio: "Pedagoga formada pela Universidade Agostinho Neto, com mestrado em Educação pela Universidade de Coimbra. Trabalhou 15 anos como professora e diretora pedagógica antes de fundar a EDUKANDA.",
      especialidade: "Pedagogia e Gestão Educacional",
      experiencia: "20 anos",
      conquistas: [
        "Prêmio Educador do Ano 2019",
        "Especialista em Currículo Angolano",
        "Autora de 3 livros pedagógicos",
      ],
      avatar: "PH",
      cor: "orange",
    },
    {
      nome: "Leo da Silva",
      cargo: "CTO & Co-Fundador",
      bio: "Engenheiro Informático formado pelo Instituto Superior Politécnico de Luanda, com especialização em IA pela MIT. Ex-desenvolvedor sênior na Microsoft África.",
      especialidade: "Inteligência Artificial e Machine Learning",
      experiencia: "12 anos",
      conquistas: ["Certificação Microsoft AI Expert", "15 patentes em IA educacional", "Speaker TEDx Luanda 2022"],
      avatar: "LS",
      cor: "blue",
    },
    {
      nome: "Maria Fernandes",
      cargo: "Diretora Pedagógica & Co-Fundadora",
      bio: "Psicóloga Educacional com doutoramento em Desenvolvimento Cognitivo. Especialista em adaptação curricular e metodologias de ensino personalizadas.",
      especialidade: "Psicologia Educacional e Desenvolvimento",
      experiencia: "18 anos",
      conquistas: [
        "Consultora UNESCO",
        "Pesquisadora em Educação Inclusiva",
        "Coordenadora de 50+ projetos educacionais",
      ],
      avatar: "MF",
      cor: "green",
    },
  ]

  const marcos = [
    {
      numero: "500K+",
      label: "Exercícios Criados",
      descricao: "Exercícios personalizados gerados pela IA",
    },
    {
      numero: "18",
      label: "Províncias",
      descricao: "Presença em todo território nacional",
    },
    {
      numero: "96%",
      label: "Satisfação",
      descricao: "Taxa de satisfação dos utilizadores",
    },
    {
      numero: "85%",
      label: "Melhoria",
      descricao: "Melhoria média no desempenho dos alunos",
    },
  ]

  const depoimentos = [
    {
      texto:
        "A EDUKANDA não é apenas uma empresa, é um movimento de transformação educacional em Angola. Estamos orgulhosos de fazer parte desta revolução.",
      autor: "Ana Mateus",
      cargo: "CEO & Fundadora",
    },
    {
      texto:
        "Usar tecnologia para preservar e valorizar nossa cultura enquanto preparamos os jovens para o futuro é o que nos motiva todos os dias.",
      autor: "João Santos",
      cargo: "CTO & Fundador",
    },
    {
      texto:
        "Cada criança que melhora suas notas através da nossa plataforma é uma vitória para toda a equipe. É isso que nos move.",
      autor: "Maria Fernandes",
      cargo: "Diretora Pedagógica",
    },
  ]

  const premios = [
    {
      ano: "2024",
      premio: "UNESCO Innovation in Education Award",
      categoria: "Melhor Plataforma de IA Educacional",
      descricao: "Reconhecimento internacional pela inovação em educação personalizada",
    },
    {
      ano: "2023",
      premio: "Angola Tech Awards",
      categoria: "Startup do Ano",
      descricao: "Primeira colocação na categoria de tecnologia educacional",
    },
    {
      ano: "2023",
      premio: "African EdTech Summit",
      categoria: "Most Promising EdTech",
      descricao: "Reconhecida como a EdTech mais promissora de África",
    },
  ]

  const planosFuturos = [
    {
      titulo: "Expansão Africana",
      descricao: "Levar a EDUKANDA para Moçambique, Cabo Verde e São Tomé e Príncipe",
      prazo: "2025",
      icone: Globe,
      cor: "blue",
    },
    {
      titulo: "IA Ainda Mais Avançada",
      descricao: "Implementar GPT-5 e tecnologias de realidade aumentada",
      prazo: "2025",
      icone: Brain,
      cor: "purple",
    },
    {
      titulo: "1 Milhão de Alunos",
      descricao: "Atingir a marca de 1 milhão de alunos ativos na plataforma",
      prazo: "2026",
      icone: Users,
      cor: "green",
    },
    {
      titulo: "Universidade EDUKANDA",
      descricao: "Criar nossa própria universidade online com cursos superiores",
      prazo: "2027",
      icone: GraduationCap,
      cor: "orange",
    },
    {
      titulo: "Centro de Pesquisa",
      descricao: "Estabelecer centro de pesquisa em IA educacional em Luanda",
      prazo: "2026",
      icone: BookOpen,
      cor: "red",
    },
    {
      titulo: "Impacto Global",
      descricao: "Ser referência mundial em educação personalizada com IA",
      prazo: "2030",
      icone: Award,
      cor: "yellow",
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
            Nossa <span className="text-shimmer">História</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            A jornada de três educadores angolanos que sonharam em revolucionar a educação através da tecnologia
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Badge className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 px-4 py-2">
              <Calendar className="h-4 w-4 mr-2" />
              Fundada em 2023
            </Badge>
            <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              10.000+ Alunos
            </Badge>
            <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2">
              <MapPin className="h-4 w-4 mr-2" />
              18 Províncias
            </Badge>
          </div>
        </div>
      </section>

      {/* Linha do Tempo */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Linha do Tempo</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Os momentos mais importantes da nossa jornada
            </p>
          </div>

          <div className="relative">
            {/* Linha vertical */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-green-500 rounded-full"></div>

            <div className="space-y-12">
              {timeline.map((evento, index) => (
                <AnimatedSection key={index} animation="fadeInUp" delay={index * 100}>
                  <div className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                    <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                      <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-3">
                            <div
                              className={`w-8 h-8 bg-${evento.cor}-100 dark:bg-${evento.cor}-900/30 rounded-full flex items-center justify-center mr-3`}
                            >
                              <evento.icone className={`h-4 w-4 text-${evento.cor}-600 dark:text-${evento.cor}-400`} />
                            </div>
                            <Badge className={`bg-${evento.cor}-500 text-white`}>{evento.ano}</Badge>
                          </div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">{evento.titulo}</h3>
                          <p className="text-muted-foreground mb-3">{evento.descricao}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{evento.detalhes}</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Ponto na linha */}
                    <div className="relative z-10">
                      <div
                        className={`w-6 h-6 bg-${evento.cor}-500 rounded-full border-4 border-background shadow-lg`}
                      ></div>
                    </div>

                    <div className="w-1/2"></div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fundadores */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Conheça os Fundadores</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As mentes visionárias por trás da revolução educacional angolana
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {fundadores.map((fundador, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 200}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition h-full">
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <div
                        className={`w-24 h-24 bg-gradient-to-br from-${fundador.cor}-400 to-${fundador.cor}-600 rounded-full flex items-center justify-center mx-auto mb-4`}
                      >
                        <span className="text-2xl text-white font-bold">{fundador.avatar}</span>
                      </div>
                      <h3 className="text-2xl font-semibold text-foreground mb-1">{fundador.nome}</h3>
                      <p className={`text-${fundador.cor}-600 dark:text-${fundador.cor}-400 font-medium mb-4`}>
                        {fundador.cargo}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">{fundador.bio}</p>

                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-foreground">{fundador.experiencia}</div>
                          <div className="text-xs text-muted-foreground">Experiência</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">{fundador.conquistas.length}</div>
                          <div className="text-xs text-muted-foreground">Conquistas</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Especialidade:</h4>
                        <p className="text-sm text-muted-foreground">{fundador.especialidade}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Principais Conquistas:</h4>
                        <ul className="space-y-1">
                          {fundador.conquistas.map((conquista, idx) => (
                            <li key={idx} className="text-xs text-muted-foreground flex items-center">
                              <Star className="h-3 w-3 text-yellow-500 mr-2 flex-shrink-0" />
                              {conquista}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Marcos e Conquistas */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Marcos e Conquistas</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Números que refletem nosso impacto na educação angolana
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {marcos.map((marco, index) => (
              <AnimatedSection key={index} animation="zoomIn" delay={index * 100}>
                <Card className="card-bg shadow-lg text-center theme-transition">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">{marco.numero}</div>
                    <div className="text-lg font-semibold text-foreground mb-1">{marco.label}</div>
                    <div className="text-sm text-muted-foreground">{marco.descricao}</div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          {/* Prêmios */}
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-8">Prêmios e Reconhecimentos</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {premios.map((premio, index) => (
              <AnimatedSection key={index} animation="slideInLeft" delay={index * 200}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <Badge className="bg-yellow-500 text-white mb-3">{premio.ano}</Badge>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{premio.premio}</h4>
                    <p className="text-orange-600 dark:text-orange-400 font-medium mb-3">{premio.categoria}</p>
                    <p className="text-sm text-muted-foreground">{premio.descricao}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos dos Fundadores */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Palavras dos Fundadores</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">O que nos motiva e inspira todos os dias</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {depoimentos.map((depoimento, index) => (
              <AnimatedSection key={index} animation="rotateIn" delay={index * 200}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition h-full">
                  <CardContent className="p-8">
                    <Quote className="h-8 w-8 text-orange-600 dark:text-orange-400 mb-4" />
                    <p className="text-muted-foreground italic mb-6 leading-relaxed">"{depoimento.texto}"</p>
                    <div className="border-t pt-4">
                      <div className="font-semibold text-foreground">{depoimento.autor}</div>
                      <div className="text-sm text-muted-foreground">{depoimento.cargo}</div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Vídeo Documentário */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Documentário: A Nossa Jornada</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Assista ao documentário completo sobre a criação e evolução da EDUKANDA
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="card-bg shadow-lg theme-transition">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-orange-100 to-green-100 dark:from-orange-900/30 dark:to-green-900/30 rounded-t-lg flex items-center justify-center relative">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎬</div>
                    <Button
                      size="lg"
                      className="bg-white/90 hover:bg-white text-orange-600 rounded-full w-20 h-20 mb-4"
                      onClick={() => handleAlert('Reproduzindo documentário "A Nossa Jornada"... 🎥')}
                    >
                      <Play className="h-8 w-8" />
                    </Button>
                    <p className="text-muted-foreground">Clique para assistir (25 minutos)</p>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-foreground mb-4">
                    "A Nossa Jornada: Como Três Sonhadores Mudaram a Educação em Angola"
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Este documentário exclusivo conta a história completa da EDUKANDA, desde a ideia inicial até se
                    tornar a principal plataforma educacional de Angola. Inclui entrevistas com os fundadores,
                    depoimentos de alunos e professores, e bastidores do desenvolvimento da IA.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                      25 minutos
                    </Badge>
                    <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                      Legendas em Português
                    </Badge>
                    <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                      Produção 2024
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Futuro */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">O Futuro da EDUKANDA</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Nossos planos para os próximos anos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {planosFuturos.map((plano, index) => (
              <AnimatedSection key={index} animation="slideInLeft" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div
                        className={`w-12 h-12 bg-${plano.cor}-100 dark:bg-${plano.cor}-900/30 rounded-full flex items-center justify-center mr-4`}
                      >
                        <plano.icone className={`h-6 w-6 text-${plano.cor}-600 dark:text-${plano.cor}-400`} />
                      </div>
                      <Badge className={`bg-${plano.cor}-500 text-white`}>{plano.prazo}</Badge>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{plano.titulo}</h3>
                    <p className="text-muted-foreground">{plano.descricao}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Faça Parte da Nossa História</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Junte-se a nós nesta jornada de transformação educacional. Sua história de sucesso pode ser a próxima que
            contaremos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white px-8 py-4 text-lg"
              onClick={() => handleAlert("Redirecionando para cadastro... 🚀")}
            >
              Começar Minha Jornada
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleAlert("Entrando em contacto... 📞")}>
              Falar com os Fundadores
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
