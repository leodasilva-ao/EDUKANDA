'use client'

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Elementos flutuantes de fundo com suporte a tema */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-orange-400 dark:bg-orange-500 rounded-full opacity-20 dark:opacity-30 animate-float animation-delay-200 theme-transition"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-green-400 dark:bg-green-500 rounded-full opacity-20 dark:opacity-30 animate-float animation-delay-600 theme-transition"></div>
      <div className="absolute top-60 left-1/4 w-3 h-3 bg-blue-400 dark:bg-blue-500 rounded-full opacity-20 dark:opacity-30 animate-float animation-delay-1000 theme-transition"></div>
      <div className="absolute bottom-40 right-10 w-5 h-5 bg-orange-400 dark:bg-orange-500 rounded-full opacity-20 dark:opacity-30 animate-float animation-delay-400 theme-transition"></div>
      <div className="absolute bottom-60 left-20 w-4 h-4 bg-green-400 dark:bg-green-500 rounded-full opacity-20 dark:opacity-30 animate-float animation-delay-800 theme-transition"></div>
      <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-blue-400 dark:bg-blue-500 rounded-full opacity-20 dark:opacity-30 animate-float animation-delay-200 theme-transition"></div>
      
      {/* Formas geométricas animadas com suporte a tema */}
      <div className="absolute top-32 right-1/3 w-8 h-8 border-2 border-orange-300 dark:border-orange-400 opacity-10 dark:opacity-20 animate-pulse-custom animation-delay-400 theme-transition"></div>
      <div className="absolute bottom-32 left-1/3 w-6 h-6 border-2 border-green-300 dark:border-green-400 opacity-10 dark:opacity-20 animate-pulse-custom animation-delay-800 theme-transition"></div>
      
      {/* Gradientes animados de fundo */}
      <div className="absolute top-0 left-0 w-full h-full particle-bg"></div>
    </div>
  )
}
