'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, User, Mail, Phone, Building2, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import type { Staff, Role, Permission } from '@/types'

const staffSchema = z.object({
  nationalId: z
    .string()
    .min(14, 'National ID must be 14 digits')
    .max(14, 'National ID must be 14 digits')
    .regex(/^\d+$/, 'National ID must contain only numbers'),
  email: z.string().email('Invalid email address'),
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  fullNameAr: z.string().min(2, 'Arabic name must be at least 2 characters'),
  employeeId: z.string().min(1, 'Employee ID is required'),
  department: z.string().min(1, 'Department is required'),
  phone: z.string().min(10, 'Phone number is required'),
  role: z.enum(['super_admin', 'reviewer', 'auditor', 'read_only']),
  permissions: z.array(z.string()),
  isActive: z.boolean(),
})

type StaffFormData = z.infer<typeof staffSchema>

interface StaffModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Staff, 'id' | 'joinedAt'>) => void
  staff?: Staff | null
  mode: 'create' | 'edit'
}

const roles: { value: Role; label: string; description: string }[] = [
  { value: 'super_admin', label: 'Super Admin', description: 'Full system access' },
  { value: 'reviewer', label: 'Reviewer', description: 'Can verify entities' },
  { value: 'auditor', label: 'Auditor', description: 'Can view audit logs' },
  { value: 'read_only', label: 'Read Only', description: 'View access only' },
]

const permissions: { value: Permission; label: string }[] = [
  { value: 'verify_entities', label: 'Verify Entities' },
  { value: 'access_supplier_data', label: 'Access Supplier Data' },
  { value: 'issue_drug_recalls', label: 'Issue Drug Recalls' },
  { value: 'manage_roles', label: 'Manage Roles' },
  { value: 'access_audit_logs', label: 'Access Audit Logs' },
  { value: 'export_reports', label: 'Export Reports' },
  { value: 'approve_registrations', label: 'Approve Registrations' },
]

const departments = [
  'Healthcare Licensing',
  'Entity Verification',
  'Compliance & Audit',
  'Data Entry',
  'Administration',
  'IT Support',
]

export function StaffModal({
  isOpen,
  onClose,
  onSubmit,
  staff,
  mode,
}: StaffModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<StaffFormData>({
    resolver: zodResolver(staffSchema),
    defaultValues: {
      nationalId: '',
      email: '',
      fullName: '',
      fullNameAr: '',
      employeeId: '',
      department: '',
      phone: '',
      role: 'read_only',
      permissions: [],
      isActive: true,
    },
  })

  const selectedRole = watch('role')
  const selectedPermissions = watch('permissions')

  useEffect(() => {
    if (staff && mode === 'edit') {
      reset({
        nationalId: staff.nationalId,
        email: staff.email,
        fullName: staff.fullName,
        fullNameAr: staff.fullNameAr,
        employeeId: staff.employeeId,
        department: staff.department,
        phone: staff.phone,
        role: staff.role,
        permissions: staff.permissions,
        isActive: staff.isActive,
      })
    } else if (mode === 'create') {
      reset({
        nationalId: '',
        email: '',
        fullName: '',
        fullNameAr: '',
        employeeId: '',
        department: '',
        phone: '',
        role: 'read_only',
        permissions: [],
        isActive: true,
      })
    }
  }, [staff, mode, reset])

  const handleFormSubmit = (data: StaffFormData) => {
    onSubmit({
      ...data,
      permissions: data.permissions as Permission[],
    })
  }

  const togglePermission = (permission: Permission) => {
    const current = selectedPermissions || []
    if (current.includes(permission)) {
      setValue('permissions', current.filter((p) => p !== permission))
    } else {
      setValue('permissions', [...current, permission])
    }
  }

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
            className="relative z-10 w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden"
          >
            <div className="glass-card rounded-3xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {mode === 'create' ? 'Add New Employee' : 'Edit Employee'}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {mode === 'create'
                      ? 'Fill in the details to add a new team member'
                      : 'Update employee information'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(handleFormSubmit)}>
                <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <User className="h-4 w-4 text-gold" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Full Name</label>
                        <Input
                          placeholder="Enter full name"
                          className="bg-secondary border-border"
                          {...register('fullName')}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-destructive">{errors.fullName.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Arabic Name</label>
                        <Input
                          placeholder="الاسم بالعربي"
                          className="bg-secondary border-border text-right"
                          dir="rtl"
                          {...register('fullNameAr')}
                        />
                        {errors.fullNameAr && (
                          <p className="text-xs text-destructive">{errors.fullNameAr.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">National ID</label>
                        <Input
                          placeholder="14-digit National ID"
                          maxLength={14}
                          className="bg-secondary border-border font-mono"
                          {...register('nationalId')}
                        />
                        {errors.nationalId && (
                          <p className="text-xs text-destructive">{errors.nationalId.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Employee ID</label>
                        <Input
                          placeholder="e.g., MOH-2024-006"
                          className="bg-secondary border-border font-mono"
                          {...register('employeeId')}
                        />
                        {errors.employeeId && (
                          <p className="text-xs text-destructive">{errors.employeeId.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gold" />
                      Contact Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Email</label>
                        <Input
                          type="email"
                          placeholder="email@moh.gov.eg"
                          className="bg-secondary border-border"
                          {...register('email')}
                        />
                        {errors.email && (
                          <p className="text-xs text-destructive">{errors.email.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Phone</label>
                        <Input
                          placeholder="+20 10 1234 5678"
                          className="bg-secondary border-border"
                          {...register('phone')}
                        />
                        {errors.phone && (
                          <p className="text-xs text-destructive">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Department */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gold" />
                      Department
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {departments.map((dept) => (
                        <label
                          key={dept}
                          className={cn(
                            'flex items-center justify-center p-3 rounded-xl cursor-pointer transition-all text-sm',
                            watch('department') === dept
                              ? 'bg-gold/20 border-2 border-gold text-gold'
                              : 'bg-secondary border-2 border-transparent hover:border-gold/30'
                          )}
                        >
                          <input
                            type="radio"
                            value={dept}
                            className="sr-only"
                            {...register('department')}
                          />
                          {dept}
                        </label>
                      ))}
                    </div>
                    {errors.department && (
                      <p className="text-xs text-destructive mt-2">{errors.department.message}</p>
                    )}
                  </div>

                  {/* Role Selection */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-gold" />
                      Role Assignment
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {roles.map((role) => (
                        <label
                          key={role.value}
                          className={cn(
                            'flex flex-col p-4 rounded-xl cursor-pointer transition-all',
                            selectedRole === role.value
                              ? 'bg-gold/20 border-2 border-gold'
                              : 'bg-secondary border-2 border-transparent hover:border-gold/30'
                          )}
                        >
                          <input
                            type="radio"
                            value={role.value}
                            className="sr-only"
                            {...register('role')}
                          />
                          <span className={cn(
                            'font-medium',
                            selectedRole === role.value ? 'text-gold' : 'text-foreground'
                          )}>
                            {role.label}
                          </span>
                          <span className="text-xs text-muted-foreground">{role.description}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Permissions Matrix */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-4">Permissions</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {permissions.map((permission) => (
                        <label
                          key={permission.value}
                          className={cn(
                            'flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all',
                            (selectedPermissions || []).includes(permission.value)
                              ? 'bg-gold/10 border border-gold/30'
                              : 'bg-secondary border border-transparent'
                          )}
                        >
                          <Checkbox
                            checked={(selectedPermissions || []).includes(permission.value)}
                            onCheckedChange={() => togglePermission(permission.value)}
                          />
                          <span className="text-sm text-foreground">{permission.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Active Status */}
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary">
                    <Checkbox
                      checked={watch('isActive')}
                      onCheckedChange={(checked) => setValue('isActive', checked as boolean)}
                    />
                    <div>
                      <p className="font-medium text-foreground">Active Status</p>
                      <p className="text-xs text-muted-foreground">
                        Inactive employees cannot access the system
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 p-6 border-t border-border bg-secondary/30">
                  <Button variant="outline" className="flex-1" onClick={onClose} type="button">
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-gold text-navy hover:bg-gold/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-navy border-t-transparent" />
                    ) : mode === 'create' ? (
                      'Add Employee'
                    ) : (
                      'Save Changes'
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
