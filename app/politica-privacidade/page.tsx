'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Eye, Lock, Users, Database, Globe, AlertTriangle, Mail, Calendar } from 'lucide-react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { FloatingElements } from '@/components/FloatingElements'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export default function PoliticaPrivacidadePage() {
  const principios = [
    {
      icon: Shield,
      title: "Proteção Total",
      description: "Seus dados são protegidos com criptografia de nível militar"
    },
    {
      icon: Eye,
      title: "Transparência",
      description: "Você sempre sabe que dados coletamos e como os usamos"
    },
    {
      icon: Lock,
      title: "Controle",
      description: "Você tem controle total sobre seus dados pessoais"
    },
    {
      icon: Users,
      title: "Não Compartilhamento",
      description: "Nunca vendemos ou compartilhamos seus dados com terceiros"
    }
  ]

  const tiposDados = [
    {
      categoria: "Dados de Identificação",
      exemplos: ["Nome completo", "Email", "Telefone", "Data de nascimento"],
      finalidade: "Criar e gerenciar sua conta na plataforma"
    },
    {
      categoria: "Dados Educacionais",
      exemplos: ["Nível de ensino", "Disciplinas", "Progresso", "Desempenho"],
      finalidade: "Personalizar a experiência de aprendizagem"
    },
    {
      categoria: "Dados de Uso",
      exemplos: ["Tempo na plataforma", "Exercícios realizados", "Preferências"],
      finalidade: "Melhorar nossos serviços e funcionalidades"
    },
    {
      categoria: "Dados Técnicos",
      exemplos: ["Endereço IP", "Tipo de dispositivo", "Navegador"],
      finalidade: "Garantir segurança e funcionamento adequado"
    }
  ]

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
            Política de <span className="text-shimmer">Privacidade</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            Sua privacidade é nossa prioridade. Conheça como protegemos e utilizamos seus dados pessoais.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Última atualização: 15 de Janeiro de 2024
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Princípios */}
      <section className="py-20 section-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Nossos Princípios</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Os valores que guiam nossa abordagem à privacidade e proteção de dados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {principios.map((principio, index) => (
              <AnimatedSection key={index} animation="bounceIn" delay={index * 100}>
                <Card className="card-bg shadow-lg hover:shadow-xl transition-all theme-transition text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <principio.icon className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">{principio.title}</h3>
                    <p className="text-muted-foreground text-sm">{principio.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-20 hero-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Introdução */}
            <AnimatedSection animation="fadeInUp">
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">1. Introdução</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-4">
                      A EDUKANDA ("nós", "nosso" ou "empresa") está comprometida em proteger e respeitar 
                      sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, 
                      armazenamos e protegemos suas informações pessoais quando você usa nossa plataforma 
                      educacional.
                    </p>
                    <p className="mb-4">
                      Esta política aplica-se a todos os usuários da plataforma EDUKANDA, incluindo 
                      alunos, pais, professores e administradores escolares em Angola e outros países 
                      onde operamos.
                    </p>
                    <p>
                      Ao usar nossos serviços, você concorda com a coleta e uso de informações de 
                      acordo com esta política. Se você não concordar com qualquer parte desta política, 
                      não deve usar nossos serviços.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Dados Coletados */}
            <AnimatedSection animation="slideInLeft" delay={200}>
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">2. Dados que Coletamos</h2>
                  <div className="space-y-6">
                    {tiposDados.map((tipo, index) => (
                      <div key={index} className="border-l-4 border-orange-500 pl-6">
                        <h3 className="text-xl font-semibold text-foreground mb-3">{tipo.categoria}</h3>
                        <p className="text-muted-foreground mb-3">{tipo.finalidade}</p>
                        <div className="flex flex-wrap gap-2">
                          {tipo.exemplos.map((exemplo, idx) => (
                            <span key={idx} className="text-xs px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full">
                              {exemplo}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Como Usamos os Dados */}
            <AnimatedSection animation="slideInRight" delay={400}>
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">3. Como Usamos Seus Dados</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-4">Utilizamos suas informações pessoais para:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                      <li>Fornecer e manter nossos serviços educacionais</li>
                      <li>Personalizar sua experiência de aprendizagem através de IA</li>
                      <li>Processar pagamentos e gerenciar assinaturas</li>
                      <li>Comunicar com você sobre atualizações e suporte</li>
                      <li>Melhorar nossos serviços e desenvolver novos recursos</li>
                      <li>Garantir a segurança e prevenir fraudes</li>
                      <li>Cumprir obrigações legais e regulamentares</li>
                    </ul>
                    <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border-l-4 border-blue-500">
                      <p className="text-blue-800 dark:text-blue-200 font-medium">
                        <AlertTriangle className="h-5 w-5 inline mr-2" />
                        Importante: Nunca usamos dados de menores para publicidade ou marketing direto.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Compartilhamento de Dados */}
            <AnimatedSection animation="fadeInUp" delay={600}>
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">4. Compartilhamento de Dados</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-4">
                      A EDUKANDA não vende, aluga ou comercializa suas informações pessoais. 
                      Podemos compartilhar seus dados apenas nas seguintes situações:
                    </p>
                    <div className="space-y-4">
                      <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Com Seu Consentimento</h4>
                        <p className="text-green-700 dark:text-green-300 text-sm">
                          Quando você nos autoriza expressamente a compartilhar informações específicas.
                        </p>
                      </div>
                      <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Prestadores de Serviços</h4>
                        <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                          Com empresas que nos ajudam a operar a plataforma (hospedagem, pagamentos, etc.), 
                          sempre sob contratos rígidos de confidencialidade.
                        </p>
                      </div>
                      <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg">
                        <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Obrigações Legais</h4>
                        <p className="text-red-700 dark:text-red-300 text-sm">
                          Quando exigido por lei, ordem judicial ou autoridades competentes.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Segurança */}
            <AnimatedSection animation="slideInLeft" delay={800}>
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">5. Segurança dos Dados</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-6">
                      Implementamos medidas de segurança técnicas e organizacionais para proteger 
                      suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2">🔐 Criptografia</h4>
                        <p className="text-sm">Dados criptografados em trânsito e em repouso usando AES-256</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2">🛡️ Firewall</h4>
                        <p className="text-sm">Proteção avançada contra ataques e tentativas de invasão</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2">👥 Acesso Limitado</h4>
                        <p className="text-sm">Apenas funcionários autorizados têm acesso aos dados</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2">📊 Monitoramento</h4>
                        <p className="text-sm">Monitoramento 24/7 para detectar atividades suspeitas</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Seus Direitos */}
            <AnimatedSection animation="slideInRight" delay={1000}>
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">6. Seus Direitos</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-4">Você tem os seguintes direitos em relação aos seus dados pessoais:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { titulo: "Acesso", descricao: "Solicitar cópia dos seus dados pessoais" },
                        { titulo: "Retificação", descricao: "Corrigir dados incorretos ou incompletos" },
                        { titulo: "Exclusão", descricao: "Solicitar a remoção dos seus dados" },
                        { titulo: "Portabilidade", descricao: "Receber seus dados em formato estruturado" },
                        { titulo: "Oposição", descricao: "Opor-se ao processamento dos seus dados" },
                        { titulo: "Limitação", descricao: "Restringir o processamento em certas situações" }
                      ].map((direito, index) => (
                        <div key={index} className="border border-border p-4 rounded-lg">
                          <h4 className="font-semibold text-foreground mb-2">✅ {direito.titulo}</h4>
                          <p className="text-sm">{direito.descricao}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg border-l-4 border-orange-500">
                      <p className="text-orange-800 dark:text-orange-200">
                        Para exercer qualquer destes direitos, entre em contacto connosco através do email: 
                        <strong> privacidade@edukanda.ao</strong>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Retenção de Dados */}
            <AnimatedSection animation="fadeInUp" delay={1200}>
              <Card className="card-bg shadow-lg mb-8 theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">7. Retenção de Dados</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-4">
                      Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as 
                      finalidades descritas nesta política, salvo quando um período de retenção 
                      mais longo for exigido por lei.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded">
                        <span className="font-medium">Dados da conta ativa</span>
                        <span className="text-sm text-muted-foreground">Durante a vigência da conta</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded">
                        <span className="font-medium">Dados de progresso educacional</span>
                        <span className="text-sm text-muted-foreground">5 anos após conclusão</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded">
                        <span className="font-medium">Dados de pagamento</span>
                        <span className="text-sm text-muted-foreground">7 anos (obrigação fiscal)</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded">
                        <span className="font-medium">Logs de segurança</span>
                        <span className="text-sm text-muted-foreground">2 anos</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Contacto */}
            <AnimatedSection animation="zoomIn" delay={1400}>
              <Card className="card-bg shadow-lg theme-transition">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">8. Contacto</h2>
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-6">
                      Se tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos 
                      seus dados pessoais, entre em contacto connosco:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-start space-x-3">
                        <Mail className="h-5 w-5 text-orange-600 dark:text-orange-400 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground">Email</h4>
                          <p className="text-sm">privacidade@edukanda.ao</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Globe className="h-5 w-5 text-orange-600 dark:text-orange-400 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground">Endereço</h4>
                          <p className="text-sm">Rua da Educação, 123<br />Luanda, Angola</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
                      <p className="text-green-800 dark:text-green-200 text-sm">
                        <strong>Compromisso:</strong> Respondemos a todas as solicitações relacionadas 
                        à privacidade em até 30 dias úteis.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
