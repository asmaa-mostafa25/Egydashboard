'use client'

import { useEffect } from 'react'
import { ToastProvider } from '@/components/toast-provider'
import { useUIStore } from '@/store'

export function Providers({ children }: { children: React.ReactNode }) {
  const { darkMode } = useUIStore()

  useEffect(() => {
    const root = document.documentElement
    // CSS uses .light class for light mode, default (no class) is dark mode
    if (darkMode) {
      root.classList.remove('light')
    } else {
      root.classList.add('light')
    }
  }, [darkMode])

  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  )
}
