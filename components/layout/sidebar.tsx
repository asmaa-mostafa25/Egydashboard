
'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Inbox,
  Building2,
  Users,
  AlertTriangle,
  FileText,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUIStore, useAuthStore } from '@/store'

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/approvals', label: 'Approval Inbox', icon: Inbox },
  { href: '/entities', label: 'Entities Directory', icon: Building2 },
  { href: '/staff', label: 'Staff Management', icon: Users },
  { href: '/drug-recalls', label: 'Drug Recall Center', icon: AlertTriangle },
  { href: '/audit-logs', label: 'Audit Logs', icon: FileText },
  { href: '/notifications', label: 'Notifications', icon: Bell },
]

const bottomItems = [
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const { logout } = useAuthStore()

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarOpen ? 280 : 80,
          x: 0,
        }}
        className={cn(
          'fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300',
          'lg:relative lg:z-0',
          !sidebarOpen && 'max-lg:-translate-x-full'
        )}
      >
        {/* Logo Section */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl overflow-hidden bg-gold/10">
              <img
                src="/logo.png"
                alt="Egy-MediChain Logo"
                className="h-8 w-8 object-contain"
              />
            </div>

            <AnimatePresence mode="wait">
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden"
                >
                  <h1 className="whitespace-nowrap text-lg font-bold text-foreground">
                    Egy-MediChain
                  </h1>
                  <p className="whitespace-nowrap text-xs text-muted-foreground">
                    Ministry of Health
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
          <button
            onClick={toggleSidebar}
            className={cn(
              'hidden rounded-lg p-2 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors lg:flex',
              !sidebarOpen && 'mx-auto'
            )}
          >
            <ChevronLeft
              className={cn(
                'h-5 w-5 transition-transform duration-300',
                !sidebarOpen && 'rotate-180'
              )}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-gold/10 text-gold'
                        : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                    )}
                    onClick={() => {
                      if (window.innerWidth < 1024) {
                        toggleSidebar()
                      }
                    }}
                  >
                    <item.icon
                      className={cn(
                        'h-5 w-5 shrink-0',
                        isActive && 'text-gold'
                      )}
                    />
                    <AnimatePresence mode="wait">
                      {sidebarOpen && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          className="overflow-hidden whitespace-nowrap"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {isActive && sidebarOpen && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto h-2 w-2 rounded-full bg-gold"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-sidebar-border p-4">
          <ul className="space-y-1">
            {bottomItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-gold/10 text-gold'
                        : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                    )}
                    onClick={() => {
                      if (window.innerWidth < 1024) {
                        toggleSidebar()
                      }
                    }}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    <AnimatePresence mode="wait">
                      {sidebarOpen && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          className="overflow-hidden whitespace-nowrap"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>
                </li>
              )
            })}
            <li>
              <button
                onClick={() => {
                  logout()
                  window.location.href = '/login'
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive/80 transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-5 w-5 shrink-0" />
                <AnimatePresence mode="wait">
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      Logout
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          </ul>
        </div>

     
       {/* Ministry Footer */}
<div className="border-t border-sidebar-border px-4 py-3">
  <AnimatePresence mode="wait">
    {sidebarOpen ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex flex-col">
          <p className="whitespace-nowrap text-xs font-semibold text-foreground leading-tight">
            Ministry of Health & Population
          </p>
          <p className="whitespace-nowrap text-[10px] text-muted-foreground leading-tight">
            وزارة الصحة والسكان
          </p>
        </div>
        <img
          src="/moh-logo.png"
          alt="Ministry of Health Logo"
          className="h-9 w-9 shrink-0 object-contain"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      </motion.div>
    ) : (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex justify-center"
      >
        <img
          src="/moh-logo.png"
          alt="Ministry of Health Logo"
          className="h-9 w-9 object-contain"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      </motion.div>
    )}
  </AnimatePresence>
</div>

      </motion.aside>
    </>
  )
}