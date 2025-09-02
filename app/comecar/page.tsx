'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, MapPin, Calendar, GraduationCap, Users, BookOpen, Brain, Zap, Star, CheckCircle, ArrowRight, Shield, Clock, Award, Smartphone } from 'lucide-react'
import Link from "next/link"
import { AnimatedSection } from '@/components/AnimatedSection'
import { FloatingElements } from '@/components/FloatingElements'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export default function ComecarPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [userType, setUserType] = useState('')
  const [formData, setFormData] = useState({
    // Dados pessoais
    nome: '',
    email: '',
    telefone: '',
    provincia: '',
    municipio: '',
    dataNascimento: '',
    
    // Dados educacionais (para alunos)
    nivelEnsino: '',
    ano: '',
    escola: '',
    disciplinasFavoritas: [],
    dificuldades: [],
    
    // Dados familiares (para pais)
    nomeFilho: '',
    idadeFilho: '',
    nivelEnsinoFilho: '',
    
    // Dados profissionais (para professores)
    instituicao: '',
    disciplinasLeciona: [],
    experiencia: '',
    
    // Preferências
    objetivos: [],
    tempoEstudo: '',
    dispositivo: '',
    
    // Termos
    aceitaTermos: false,
    aceitaNewsletter: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const totalSteps = 4

  const provincias = [
    'Luanda', 'Benguela', 'Huambo', 'Lobito', 'Cabinda', 'Huíla', 
    'Malanje', 'Namibe', 'Uíge', 'Zaire', 'Lunda Norte', 'Lunda Sul',
    'Moxico', 'Cuando Cubango', 'Cunene', 'Bié', 'Bengo', 'Cuanza Norte', 'Cuanza Sul'
  ]

  const disciplinas = [
    'Matemática', 'Português', 'Física', 'Química', 'Biologia', 
    'História', 'Geografia', 'Inglês', 'Francês', 'Educação Visual',
    'Educação Musical', 'Educação Física', 'Filosofia', 'Informática'
  ]

  const userTypes = [
    {
      id: 'aluno',
      title: 'Sou Aluno',
      description: 'Quero aprender com IA personalizada',
      icon: GraduationCap,
      color: 'blue',
      benefits: ['Exercícios personalizados', 'Feedback instantâneo', 'Gamificação']
    },
    {
      id: 'pai',
      title: 'Sou Pai/Mãe',
      description: 'Quero acompanhar o progresso do meu filho',
      icon: Users,
      color: 'green',
      benefits: ['Relatórios detalhados', 'Comunicação com professores', 'Controle parental']
    },
    {
      id: 'professor',
      title: 'Sou Professor',
      description: 'Quero usar IA na minha metodologia',
      icon: BookOpen,
      color: 'orange',
      benefits: ['Ferramentas pedagógicas', 'Análise de turmas', 'Conteúdo adaptado']
    }
  ]

  const planos = [
    {
      id: 'basico',
      nome: 'Básico',
      preco: 'Gratuito',
      periodo: '7 dias',
      descricao: 'Perfeito para experimentar',
      recursos: [
        'Acesso a 3 disciplinas',
        'Exercícios básicos',
        'Relatórios simples',
        'Suporte por email'
      ],
      popular: false,
      cor: 'gray'
    },
    {
      id: 'estudante',
      nome: 'Estudante',
      preco: '2.500',
      periodo: 'Kz/mês',
      descricao: 'Ideal para alunos individuais',
      recursos: [
        'Todas as disciplinas',
        'IA adaptativa completa',
        'Relatórios detalhados',
        'Gamificação avançada',
        'Suporte prioritário'
      ],
      popular: true,
      cor: 'blue'
    },
    {
      id: 'familia',
      nome: 'Família',
      preco: '4.000',
      periodo: 'Kz/mês',
      descricao: 'Para até 4 filhos',
      recursos: [
        'Tudo do plano Estudante',
        'Até 4 perfis de alunos',
        'Dashboard para pais',
        'Relatórios familiares',
        'Controle parental',
        'Suporte telefônico'
      ],
      popular: false,
      cor: 'green'
    },
    {
      id: 'escola',
      nome: 'Escola',
      preco: 'Personalizado',
      periodo: '',
      descricao: 'Para instituições de ensino',
      recursos: [
        'Licenças ilimitadas',
        'Ferramentas para professores',
        'Análise de turmas',
        'Integração com sistemas',
        'Treinamento incluído',
        'Suporte dedicado'
      ],
      popular: false,
      cor: 'purple'
    }
  ]

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    // Simular processo de cadastro
    setTimeout(() => {
      setIsSubmitting(false)
      setIsComplete(true)
    }, 3000)
  }

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const toggleArrayField = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }))
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background transition-colors duration-500">
        <FloatingElements />
        <Header />
        <Breadcrumbs />
        
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <div className="max-w-2xl mx-auto">
              <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
              </div>
              
              <h1 className="text-4xl font-bold text-foreground mb-6">
                Bem-vindo à EDUKANDA! 🎉
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8">
                Sua conta foi criada com sucesso. Enviamos um email de confirmação para{' '}
                <strong>{formData.email}</strong>
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="card-bg shadow-lg theme-transition">
                  <CardContent className="p-6 text-center">
                    <Mail className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">Confirme seu Email</h3>
                    <p className="text-sm text-muted-foreground">Verifique sua caixa de entrada</p>
                  </CardContent>
                </Card>
                
                <Card className="card-bg shadow-lg theme-transition">
                  <CardContent className="p-6 text-center">
                    <Smartphone className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">Baixe o App</h3>
                    <p className="text-sm text-muted-foreground">Disponível para Android e iOS</p>
                  </CardContent>
                </Card>
                
                <Card className="card-bg shadow-lg theme-transition">
                  <CardContent className="p-6 text-center">
                    <Brain className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">Comece a Aprender</h3>
                    <p className="text-sm text-muted-foreground">Sua jornada personalizada aguarda</p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white"
                  onClick={() => alert('Redirecionando para a plataforma... 🚀')}
                >
                  Acessar Plataforma
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => alert('Baixando aplicativo... 📱')}
                >
                  Baixar App Mobile
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <FloatingElements />
      
      {/* Header */}
      <Header />
      <Breadcrumbs />

      {/* Hero Section */}
      <section className="py-12 px-4 hero-gradient">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 animate-fadeInUp">
            Comece Sua Jornada na <span className="text-shimmer">EDUKANDA</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto animate-fadeInUp animation-delay-200">
            Crie sua conta em poucos minutos e descubra como a IA pode personalizar seu aprendizado
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Passo {currentStep} de {totalSteps}</span>
              <span className="text-sm text-muted-foreground">{Math.round((currentStep / totalSteps) * 100)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-orange-600 to-green-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário de Cadastro */}
      <section className="py-12 section-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Passo 1: Tipo de Usuário */}
            {currentStep === 1 && (
              <AnimatedSection animation="fadeInUp">
                <Card className="card-bg shadow-lg theme-transition">
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold text-foreground mb-4">Quem é você?</h2>
                      <p className="text-muted-foreground">Escolha o perfil que melhor descreve você para personalizarmos sua experiência</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {userTypes.map((type) => (
                        <Card 
                          key={type.id}
                          className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                            userType === type.id 
                              ? 'ring-2 ring-orange-500 bg-orange-50 dark:bg-orange-950/30' 
                              : 'hover:shadow-lg'
                          }`}
                          onClick={() => setUserType(type.id)}
                        >
                          <CardContent className="p-6 text-center">
                            <div className={`w-16 h-16 bg-${type.color}-100 dark:bg-${type.color}-900/30 rounded-full flex items-center justify-center mx-auto mb-4`}>
                              <type.icon className={`h-8 w-8 text-${type.color}-600 dark:text-${type.color}-400`} />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{type.title}</h3>
                            <p className="text-muted-foreground text-sm mb-4">{type.description}</p>
                            <div className="space-y-1">
                              {type.benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-center text-xs text-muted-foreground">
                                  <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                                  {benefit}
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div className="flex justify-end mt-8">
                      <Button 
                        onClick={handleNext}
                        disabled={!userType}
                        className="bg-orange-600 hover:bg-orange-700 text-white"
                      >
                        Continuar <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            )}

            {/* Passo 2: Dados Pessoais */}
            {currentStep === 2 && (
              <AnimatedSection animation="slideInLeft">
                <Card className="card-bg shadow-lg theme-transition">
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold text-foreground mb-4">Dados Pessoais</h2>
                      <p className="text-muted-foreground">Conte-nos um pouco sobre você</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="nome">Nome Completo *</Label>
                        <Input 
                          id="nome"
                          placeholder="Seu nome completo"
                          value={formData.nome}
                          onChange={(e) => updateFormData('nome', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input 
                          id="email"
                          type="email"
                          placeholder="seu@email.com"
                          value={formData.email}
                          onChange={(e) => updateFormData('email', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="telefone">Telefone</Label>
                        <Input 
                          id="telefone"
                          placeholder="+244 9XX XXX XXX"
                          value={formData.telefone}
                          onChange={(e) => updateFormData('telefone', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                        <Input 
                          id="dataNascimento"
                          type="date"
                          value={formData.dataNascimento}
                          onChange={(e) => updateFormData('dataNascimento', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="provincia">Província *</Label>
                        <Select onValueChange={(value) => updateFormData('provincia', value)}>
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Selecione sua província" />
                          </SelectTrigger>
                          <SelectContent>
                            {provincias.map((provincia) => (
                              <SelectItem key={provincia} value={provincia}>
                                {provincia}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="municipio">Município</Label>
                        <Input 
                          id="municipio"
                          placeholder="Seu município"
                          value={formData.municipio}
                          onChange={(e) => updateFormData('municipio', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-between mt-8">
                      <Button variant="outline" onClick={handlePrevious}>
                        Voltar
                      </Button>
                      <Button 
                        onClick={handleNext}
                        disabled={!formData.nome || !formData.email || !formData.provincia}
                        className="bg-orange-600 hover:bg-orange-700 text-white"
                      >
                        Continuar <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            )}

            {/* Passo 3: Dados Específicos */}
            {currentStep === 3 && (
              <AnimatedSection animation="slideInRight">
                <Card className="card-bg shadow-lg theme-transition">
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold text-foreground mb-4">
                        {userType === 'aluno' && 'Dados Educacionais'}
                        {userType === 'pai' && 'Dados do Seu Filho'}
                        {userType === 'professor' && 'Dados Profissionais'}
                      </h2>
                      <p className="text-muted-foreground">
                        {userType === 'aluno' && 'Ajude-nos a personalizar sua experiência de aprendizado'}
                        {userType === 'pai' && 'Informações sobre o filho que usará a plataforma'}
                        {userType === 'professor' && 'Conte-nos sobre sua experiência pedagógica'}
                      </p>
                    </div>
                    
                    {userType === 'aluno' && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <Label>Nível de Ensino *</Label>
                            <Select onValueChange={(value) => updateFormData('nivelEnsino', value)}>
                              <SelectTrigger className="mt-2">
                                <SelectValue placeholder="Selecione seu nível" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="primario">Ensino Primário (1ª-6ª classe)</SelectItem>
                                <SelectItem value="secundario1">1º Ciclo Secundário (7ª-9ª classe)</SelectItem>
                                <SelectItem value="secundario2">2º Ciclo Secundário (10ª-12ª classe)</SelectItem>
                                <SelectItem value="superior">Ensino Superior</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label>Ano/Classe Atual</Label>
                            <Input 
                              placeholder="Ex: 8ª classe"
                              value={formData.ano}
                              onChange={(e) => updateFormData('ano', e.target.value)}
                              className="mt-2"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label>Escola/Instituição</Label>
                          <Input 
                            placeholder="Nome da sua escola"
                            value={formData.escola}
                            onChange={(e) => updateFormData('escola', e.target.value)}
                            className="mt-2"
                          />
                        </div>
                        
                        <div>
                          <Label>Disciplinas Favoritas</Label>
                          <p className="text-sm text-muted-foreground mb-3">Selecione as disciplinas que mais gosta</p>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {disciplinas.map((disciplina) => (
                              <div key={disciplina} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`fav-${disciplina}`}
                                  checked={formData.disciplinasFavoritas.includes(disciplina)}
                                  onCheckedChange={() => toggleArrayField('disciplinasFavoritas', disciplina)}
                                />
                                <Label htmlFor={`fav-${disciplina}`} className="text-sm">{disciplina}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <Label>Disciplinas com Dificuldade</Label>
                          <p className="text-sm text-muted-foreground mb-3">Onde precisa de mais ajuda?</p>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {disciplinas.map((disciplina) => (
                              <div key={disciplina} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`dif-${disciplina}`}
                                  checked={formData.dificuldades.includes(disciplina)}
                                  onCheckedChange={() => toggleArrayField('dificuldades', disciplina)}
                                />
                                <Label htmlFor={`dif-${disciplina}`} className="text-sm">{disciplina}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {userType === 'pai' && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <Label>Nome do Filho *</Label>
                            <Input 
                              placeholder="Nome completo do filho"
                              value={formData.nomeFilho}
                              onChange={(e) => updateFormData('nomeFilho', e.target.value)}
                              className="mt-2"
                            />
                          </div>
                          
                          <div>
                            <Label>Idade do Filho *</Label>
                            <Input 
                              type="number"
                              placeholder="Idade em anos"
                              value={formData.idadeFilho}
                              onChange={(e) => updateFormData('idadeFilho', e.target.value)}
                              className="mt-2"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label>Nível de Ensino do Filho *</Label>
                          <Select onValueChange={(value) => updateFormData('nivelEnsinoFilho', value)}>
                            <SelectTrigger className="mt-2">
                              <SelectValue placeholder="Selecione o nível" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="primario">Ensino Primário (1ª-6ª classe)</SelectItem>
                              <SelectItem value="secundario1">1º Ciclo Secundário (7ª-9ª classe)</SelectItem>
                              <SelectItem value="secundario2">2º Ciclo Secundário (10ª-12ª classe)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                    
                    {userType === 'professor' && (
                      <div className="space-y-6">
                        <div>
                          <Label>Instituição de Ensino *</Label>
                          <Input 
                            placeholder="Nome da escola/universidade"
                            value={formData.instituicao}
                            onChange={(e) => updateFormData('instituicao', e.target.value)}
                            className="mt-2"
                          />
                        </div>
                        
                        <div>
                          <Label>Disciplinas que Leciona</Label>
                          <p className="text-sm text-muted-foreground mb-3">Selecione suas disciplinas</p>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {disciplinas.map((disciplina) => (
                              <div key={disciplina} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`lec-${disciplina}`}
                                  checked={formData.disciplinasLeciona.includes(disciplina)}
                                  onCheckedChange={() => toggleArrayField('disciplinasLeciona', disciplina)}
                                />
                                <Label htmlFor={`lec-${disciplina}`} className="text-sm">{disciplina}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <Label>Anos de Experiência</Label>
                          <Select onValueChange={(value) => updateFormData('experiencia', value)}>
                            <SelectTrigger className="mt-2">
                              <SelectValue placeholder="Selecione sua experiência" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0-2">0-2 anos</SelectItem>
                              <SelectItem value="3-5">3-5 anos</SelectItem>
                              <SelectItem value="6-10">6-10 anos</SelectItem>
                              <SelectItem value="11-20">11-20 anos</SelectItem>
                              <SelectItem value="20+">Mais de 20 anos</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between mt-8">
                      <Button variant="outline" onClick={handlePrevious}>
                        Voltar
                      </Button>
                      <Button 
                        onClick={handleNext}
                        className="bg-orange-600 hover:bg-orange-700 text-white"
                      >
                        Continuar <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            )}

            {/* Passo 4: Plano e Finalização */}
            {currentStep === 4 && (
              <AnimatedSection animation="fadeInUp">
                <div className="space-y-8">
                  {/* Escolha do Plano */}
                  <Card className="card-bg shadow-lg theme-transition">
                    <CardContent className="p-8">
                      <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-foreground mb-4">Escolha Seu Plano</h2>
                        <p className="text-muted-foreground">Comece com 7 dias gratuitos em qualquer plano</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {planos.map((plano) => (
                          <Card 
                            key={plano.id}
                            className={`cursor-pointer transition-all duration-300 hover:scale-105 relative ${
                              plano.popular 
                                ? 'ring-2 ring-orange-500 bg-orange-50 dark:bg-orange-950/30' 
                                : 'hover:shadow-lg'
                            }`}
                          >
                            {plano.popular && (
                              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                <Badge className="bg-orange-500 text-white">Mais Popular</Badge>
                              </div>
                            )}
                            <CardContent className="p-6 text-center">
                              <h3 className="text-xl font-semibold text-foreground mb-2">{plano.nome}</h3>
                              <div className="mb-4">
                                <span className="text-3xl font-bold text-foreground">{plano.preco}</span>
                                {plano.periodo && <span className="text-muted-foreground">/{plano.periodo}</span>}
                              </div>
                              <p className="text-muted-foreground text-sm mb-6">{plano.descricao}</p>
                              <ul className="space-y-2 mb-6">
                                {plano.recursos.map((recurso, idx) => (
                                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                    {recurso}
                                  </li>
                                ))}
                              </ul>
                              <Button 
                                className={`w-full ${
                                  plano.popular 
                                    ? 'bg-orange-600 hover:bg-orange-700 text-white' 
                                    : 'bg-muted hover:bg-muted/80'
                                }`}
                                onClick={() => alert(`Plano ${plano.nome} selecionado! 🎯`)}
                              >
                                {plano.id === 'escola' ? 'Contactar' : 'Escolher Plano'}
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Termos e Finalização */}
                  <Card className="card-bg shadow-lg theme-transition">
                    <CardContent className="p-8">
                      <div className="space-y-6">
                        <div className="flex items-start space-x-3">
                          <Checkbox 
                            id="termos"
                            checked={formData.aceitaTermos}
                            onCheckedChange={(checked) => updateFormData('aceitaTermos', checked)}
                          />
                          <div>
                            <Label htmlFor="termos" className="text-sm">
                              Aceito os{' '}
                              <Link href="/termos" className="text-orange-600 hover:underline">
                                Termos de Uso
                              </Link>{' '}
                              e a{' '}
                              <Link href="/politica-privacidade" className="text-orange-600 hover:underline">
                                Política de Privacidade
                              </Link>{' '}
                              da EDUKANDA *
                            </Label>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <Checkbox 
                            id="newsletter"
                            checked={formData.aceitaNewsletter}
                            onCheckedChange={(checked) => updateFormData('aceitaNewsletter', checked)}
                          />
                          <Label htmlFor="newsletter" className="text-sm">
                            Quero receber novidades, dicas de estudo e ofertas especiais por email
                          </Label>
                        </div>
                        
                        <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border-l-4 border-green-500">
                          <div className="flex items-center mb-2">
                            <Shield className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
                            <h4 className="font-semibold text-green-800 dark:text-green-200">Garantia de 7 Dias</h4>
                          </div>
                          <p className="text-green-700 dark:text-green-300 text-sm">
                            Experimente gratuitamente por 7 dias. Cancele a qualquer momento sem custos.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex justify-between mt-8">
                        <Button variant="outline" onClick={handlePrevious}>
                          Voltar
                        </Button>
                        <Button 
                          onClick={handleSubmit}
                          disabled={!formData.aceitaTermos || isSubmitting}
                          className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white px-8"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Criando Conta...
                            </>
                          ) : (
                            <>
                              Criar Conta <CheckCircle className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </AnimatedSection>
            )}
            
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
