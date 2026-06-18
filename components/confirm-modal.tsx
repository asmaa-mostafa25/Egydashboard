'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertTriangle, CheckCircle, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: 'default' | 'danger' | 'success' | 'warning'
  isLoading?: boolean
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
  isLoading = false,
}: ConfirmModalProps) {
  const icons = {
    default: Info,
    danger: AlertTriangle,
    success: CheckCircle,
    warning: AlertTriangle,
  }

  const iconColors = {
    default: 'text-chart-2',
    danger: 'text-destructive',
    success: 'text-success',
    warning: 'text-warning',
  }

  const buttonColors = {
    default: 'bg-gold text-navy hover:bg-gold/90',
    danger: 'bg-destructive text-white hover:bg-destructive/90',
    success: 'bg-success text-white hover:bg-success/90',
    warning: 'bg-warning text-navy hover:bg-warning/90',
  }

  const Icon = icons[variant]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-md mx-4"
          >
            <div className="glass-card rounded-2xl p-6">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div
                  className={cn(
                    'mb-4 rounded-full p-3',
                    variant === 'danger' && 'bg-destructive/10',
                    variant === 'success' && 'bg-success/10',
                    variant === 'warning' && 'bg-warning/10',
                    variant === 'default' && 'bg-chart-2/10'
                  )}
                >
                  <Icon className={cn('h-8 w-8', iconColors[variant])} />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground mb-6">{message}</p>

                <div className="flex w-full gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={onClose}
                    disabled={isLoading}
                  >
                    {cancelText}
                  </Button>
                  <Button
                    className={cn('flex-1', buttonColors[variant])}
                    onClick={onConfirm}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                      confirmText
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
