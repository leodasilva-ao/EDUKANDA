'use client'

export function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-orange-200 dark:border-orange-800 rounded-full animate-spin">
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-orange-600 rounded-full animate-spin"></div>
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">Carregando EDUKANDA</h3>
          <p className="text-muted-foreground text-sm">Preparando sua experiência educacional...</p>
        </div>
      </div>
    </div>
  )
}
