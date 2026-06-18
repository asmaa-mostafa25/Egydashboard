'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Settings,
  Bell,
  Globe,
  Moon,
  Sun,
  Shield,
  Database,
  Mail,
  Monitor,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { useToast } from '@/components/toast-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { useUIStore } from '@/store'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
  const { darkMode, toggleDarkMode } = useUIStore()
  const { addToast } = useToast()

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    approvals: true,
    recalls: true,
    system: false,
  })

  const [language, setLanguage] = useState('en')

  const handleSave = () => {
    addToast({
      title: 'Settings Saved',
      message: 'Your preferences have been updated successfully',
      type: 'success',
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">
            Configure your application preferences
          </p>
        </div>

        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <Monitor className="h-5 w-5 text-gold" />
            Appearance
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
              <div className="flex items-center gap-3">
                {darkMode ? <Moon className="h-5 w-5 text-gold" /> : <Sun className="h-5 w-5 text-gold" />}
                <div>
                  <p className="font-medium text-foreground">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">
                    Toggle between light and dark themes
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={toggleDarkMode}
                className={cn(
                  'w-20',
                  darkMode ? 'bg-gold/20 border-gold text-gold' : ''
                )}
              >
                {darkMode ? 'On' : 'Off'}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Language */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <Globe className="h-5 w-5 text-gold" />
            Language & Region
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {[
              { code: 'en', label: 'English', native: 'English' },
              { code: 'ar', label: 'Arabic', native: 'العربية' },
            ].map((lang) => (
              <label
                key={lang.code}
                className={cn(
                  'flex items-center justify-center p-4 rounded-xl cursor-pointer transition-all',
                  language === lang.code
                    ? 'bg-gold/20 border-2 border-gold'
                    : 'bg-secondary border-2 border-transparent hover:border-gold/30'
                )}
              >
                <input
                  type="radio"
                  name="language"
                  value={lang.code}
                  checked={language === lang.code}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="sr-only"
                />
                <div className="text-center">
                  <p className={cn(
                    'font-medium',
                    language === lang.code ? 'text-gold' : 'text-foreground'
                  )}>
                    {lang.label}
                  </p>
                  <p className="text-sm text-muted-foreground">{lang.native}</p>
                </div>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <Bell className="h-5 w-5 text-gold" />
            Notifications
          </h3>
          
          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email Notifications', description: 'Receive notifications via email' },
              { key: 'push', label: 'Push Notifications', description: 'Receive browser push notifications' },
              { key: 'approvals', label: 'Approval Alerts', description: 'Get notified about new approval requests' },
              { key: 'recalls', label: 'Drug Recall Alerts', description: 'Immediate alerts for new drug recalls' },
              { key: 'system', label: 'System Updates', description: 'Notifications about system maintenance' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <Checkbox
                  checked={notifications[item.key as keyof typeof notifications]}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => ({ ...prev, [item.key]: checked }))
                  }
                />
              </label>
            ))}
          </div>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <Shield className="h-5 w-5 text-gold" />
            Security Settings
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">Session Timeout</p>
                <p className="text-sm text-muted-foreground">
                  Automatically log out after inactivity
                </p>
              </div>
              <select className="bg-secondary border border-border rounded-lg px-3 py-2 text-foreground">
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">Login Alerts</p>
                <p className="text-sm text-muted-foreground">
                  Get notified of new login sessions
                </p>
              </div>
              <Checkbox defaultChecked />
            </div>
          </div>
        </motion.div>

        {/* Data & Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <Database className="h-5 w-5 text-gold" />
            Data & Privacy
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-secondary/50">
              <p className="font-medium text-foreground mb-2">Export Your Data</p>
              <p className="text-sm text-muted-foreground mb-4">
                Download a copy of all your data and activity logs
              </p>
              <Button variant="outline" size="sm">
                Request Data Export
              </Button>
            </div>

            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
              <p className="font-medium text-destructive mb-2">Danger Zone</p>
              <p className="text-sm text-muted-foreground mb-4">
                Permanently delete your account and all associated data
              </p>
              <Button variant="outline" size="sm" className="border-destructive text-destructive hover:bg-destructive/10">
                Delete Account
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button variant="outline">Cancel</Button>
          <Button onClick={handleSave} className="bg-gold text-navy hover:bg-gold/90">
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
