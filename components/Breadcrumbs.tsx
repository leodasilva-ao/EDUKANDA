'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'

export function Breadcrumbs() {
  const pathname = usePathname()
  
  // Não mostrar breadcrumbs na página inicial
  if (pathname === '/') return null

  const pathSegments = pathname.split('/').filter(segment => segment !== '')
  
  const breadcrumbItems = [
    { href: '/', label: 'Início', icon: Home }
  ]

  // Mapear segmentos para labels amigáveis
  const segmentLabels: { [key: string]: string } = {
    'sobre': 'Sobre Nós',
    'funcionalidades': 'Funcionalidades',
    'disciplinas': 'Disciplinas',
    'testemunhos': 'Testemunhos',
    'contactos': 'Contactos',
    'ajuda': 'Central de Ajuda'
  }

  pathSegments.forEach((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/')
    const label = segmentLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1)
    
    breadcrumbItems.push({ href, label })
  })

  return (
    <nav className="bg-muted/30 py-3 border-b border-border">
      <div className="container mx-auto px-4">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="h-4 w-4 text-muted-foreground mx-2" />
              )}
              {index === breadcrumbItems.length - 1 ? (
                <span className="text-foreground font-medium flex items-center">
                  {index === 0 && item.icon && <item.icon className="h-4 w-4 mr-1" />}
                  {item.label}
                </span>
              ) : (
                <Link 
                  href={item.href} 
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center"
                >
                  {index === 0 && item.icon && <item.icon className="h-4 w-4 mr-1" />}
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
