'use client'

import { usePageTransition } from '@/hooks/usePageTransition'
import { LoadingSpinner } from '@/components/LoadingSpinner'

export default function Template({ children }: { children: React.ReactNode }) {
  const { isLoading } = usePageTransition()

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <div className="animate-fadeInUp">
      {children}
    </div>
  )
}
