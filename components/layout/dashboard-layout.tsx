'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Sidebar } from './sidebar'
import { Navbar } from './navbar'
import { FirstLoginModal } from '@/components/first-login-modal'
import { useAuthStore, useUIStore } from '@/store'
import { ToastProvider } from '@/components/toast-provider'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter()
  const { isAuthenticated, showFirstLoginModal } = useAuthStore()
  const { sidebarOpen } = useUIStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <ToastProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={typeof window !== 'undefined' ? window.location.pathname : 'initial'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={sidebarOpen ? '' : ''}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* First Login Modal */}
        <FirstLoginModal isOpen={showFirstLoginModal} />
      </div>
    </ToastProvider>
  )
}
