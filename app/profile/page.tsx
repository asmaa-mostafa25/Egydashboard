'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  User,
  Mail,
  Phone,
  Building2,
  Shield,
  Globe,
  Monitor,
  Clock,
  Lock,
  Key,
  LogOut,
  Eye,
  EyeOff,
  CheckCircle,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { useToast } from '@/components/toast-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/store'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type PasswordFormData = z.infer<typeof passwordSchema>

export default function ProfilePage() {
  const { user } = useAuthStore()
  const { addToast } = useToast()
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  })

  const onSubmitPassword = async (data: PasswordFormData) => {
    setIsChangingPassword(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsChangingPassword(false)
    reset()
    addToast({
      title: 'Password Updated',
      message: 'Your password has been changed successfully',
      type: 'success',
    })
  }

  if (!user) return null

  const securityActivities = [
    { action: 'Login', device: 'Chrome on Windows', ip: '197.54.123.45', time: '2024-01-15T09:30:00Z' },
    { action: 'Password Changed', device: 'Chrome on Windows', ip: '197.54.123.45', time: '2024-01-10T14:20:00Z' },
    { action: 'Login', device: 'Safari on macOS', ip: '197.54.123.46', time: '2024-01-08T11:15:00Z' },
    { action: 'Logout', device: 'Chrome on Windows', ip: '197.54.123.45', time: '2024-01-07T18:00:00Z' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">
            Manage your account settings and security
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gold/20 text-gold text-3xl font-bold mx-auto">
                  {user.fullName.charAt(0)}
                </div>
                <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-success border-4 border-card" />
              </div>
              <h2 className="text-xl font-bold text-foreground">{user.fullName}</h2>
              <p className="text-muted-foreground">{user.fullNameAr}</p>
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 text-gold text-sm font-medium">
                <Shield className="h-4 w-4" />
                {user.role.replace('_', ' ').toUpperCase()}
              </div>
            </div>
          </motion.div>

          {/* Profile Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Profile Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Employee ID</p>
                    <p className="font-medium text-foreground">{user.employeeId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Department</p>
                    <p className="font-medium text-foreground">{user.department}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Last Login IP</p>
                    <p className="font-medium text-foreground font-mono">{user.lastLoginIp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <Monitor className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Last Device</p>
                    <p className="font-medium text-foreground">{user.lastLoginDevice}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Last Login</p>
                    <p className="font-medium text-foreground">
                      {format(new Date(user.lastLoginAt), 'PPp')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Change Password */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <Lock className="h-5 w-5 text-gold" />
                Change Password
              </h3>
              <form onSubmit={handleSubmit(onSubmitPassword)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Current Password</label>
                    <div className="relative">
                      <Input
                        type={showCurrentPassword ? 'text' : 'password'}
                        placeholder="Enter current password"
                        className="pr-10 bg-secondary border-border"
                        {...register('currentPassword')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.currentPassword && (
                      <p className="text-xs text-destructive">{errors.currentPassword.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">New Password</label>
                    <div className="relative">
                      <Input
                        type={showNewPassword ? 'text' : 'password'}
                        placeholder="Enter new password"
                        className="pr-10 bg-secondary border-border"
                        {...register('newPassword')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.newPassword && (
                      <p className="text-xs text-destructive">{errors.newPassword.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Confirm Password</label>
                    <Input
                      type="password"
                      placeholder="Confirm new password"
                      className="bg-secondary border-border"
                      {...register('confirmPassword')}
                    />
                    {errors.confirmPassword && (
                      <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                    )}
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isChangingPassword}
                  className="bg-gold text-navy hover:bg-gold/90"
                >
                  {isChangingPassword ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-navy border-t-transparent" />
                      Updating...
                    </div>
                  ) : (
                    'Update Password'
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* MFA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Key className="h-5 w-5 text-gold" />
                Two-Factor Auth
              </h3>
              <div className={cn(
                'flex items-center gap-3 p-4 rounded-xl mb-4',
                user.mfaEnabled ? 'bg-success/10' : 'bg-warning/10'
              )}>
                <CheckCircle className={cn(
                  'h-5 w-5',
                  user.mfaEnabled ? 'text-success' : 'text-warning'
                )} />
                <span className={cn(
                  'font-medium',
                  user.mfaEnabled ? 'text-success' : 'text-warning'
                )}>
                  {user.mfaEnabled ? 'Enabled' : 'Not Enabled'}
                </span>
              </div>
              <Button variant="outline" className="w-full" disabled={user.mfaEnabled}>
                {user.mfaEnabled ? 'Manage MFA' : 'Enable MFA'}
              </Button>
            </div>
          </motion.div>

          {/* Security Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Shield className="h-5 w-5 text-gold" />
                  Security Activity
                </h3>
                <Button variant="outline" size="sm" className="gap-2 text-destructive border-destructive">
                  <LogOut className="h-4 w-4" />
                  Logout Other Devices
                </Button>
              </div>
              <div className="space-y-3">
                {securityActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-muted p-2">
                        {activity.action === 'Login' ? (
                          <LogOut className="h-4 w-4 text-success rotate-180" />
                        ) : activity.action === 'Logout' ? (
                          <LogOut className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Lock className="h-4 w-4 text-warning" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.device}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-muted-foreground">{activity.ip}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(activity.time), 'MMM d, HH:mm')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  )
}
