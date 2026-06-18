'use client'

import { motion } from 'framer-motion'
import {
  Bell,
  CheckCircle,
  AlertTriangle,
  Info,
  AlertCircle,
  Check,
  Trash2,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Button } from '@/components/ui/button'
import { useNotificationStore } from '@/store'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const typeIcons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const typeColors = {
  success: 'text-success bg-success/10 border-success/20',
  error: 'text-destructive bg-destructive/10 border-destructive/20',
  warning: 'text-warning bg-warning/10 border-warning/20',
  info: 'text-chart-2 bg-chart-2/10 border-chart-2/20',
}

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotificationStore()

  const unreadNotifications = notifications.filter((n) => !n.isRead)
  const readNotifications = notifications.filter((n) => n.isRead)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground">
              Stay updated with system alerts and activities
            </p>
          </div>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" className="gap-2">
              <Check className="h-4 w-4" />
              Mark all as read
            </Button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total', count: notifications.length, color: 'text-foreground' },
            { label: 'Unread', count: unreadCount, color: 'text-gold' },
            { label: 'Alerts', count: notifications.filter(n => n.type === 'warning' || n.type === 'error').length, color: 'text-warning' },
            { label: 'Info', count: notifications.filter(n => n.type === 'info' || n.type === 'success').length, color: 'text-chart-2' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl p-4"
            >
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
            </motion.div>
          ))}
        </div>

        {/* Unread Notifications */}
        {unreadNotifications.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-gold" />
              Unread ({unreadCount})
            </h2>
            <div className="space-y-3">
              {unreadNotifications.map((notification, index) => {
                const Icon = typeIcons[notification.type]
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      'glass-card rounded-xl p-4 border-l-4 flex items-start gap-4',
                      typeColors[notification.type]
                    )}
                  >
                    <div className={cn('rounded-lg p-2', typeColors[notification.type])}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-medium text-foreground">{notification.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                          className="shrink-0"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                        </span>
                        {notification.link && (
                          <Link
                            href={notification.link}
                            className="text-xs text-gold hover:underline"
                          >
                            View details
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {/* Read Notifications */}
        {readNotifications.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 text-muted-foreground">
              Earlier
            </h2>
            <div className="space-y-2">
              {readNotifications.map((notification, index) => {
                const Icon = typeIcons[notification.type]
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    className="glass-card rounded-xl p-4 flex items-start gap-4 opacity-70"
                  >
                    <div className="rounded-lg p-2 bg-muted">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground text-sm">{notification.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {notification.message}
                      </p>
                      <span className="text-xs text-muted-foreground mt-2 block">
                        {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    {notification.link && (
                      <Link
                        href={notification.link}
                        className="text-xs text-gold hover:underline shrink-0"
                      >
                        View
                      </Link>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {notifications.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Notifications</h3>
            <p className="text-muted-foreground">
              You&apos;re all caught up! Check back later for updates.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
