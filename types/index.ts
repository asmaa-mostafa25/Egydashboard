// User & Authentication Types
export interface User {
  id: string
  nationalId: string
  email: string
  fullName: string
  fullNameAr: string
  avatar?: string
  employeeId: string
  department: string
  role: Role
  permissions: Permission[]
  isFirstLogin: boolean
  isActive: boolean
  mfaEnabled: boolean
  lastLoginIp: string
  lastLoginDevice: string
  lastLoginAt: string
  createdAt: string
}

export type Role = 'super_admin' | 'reviewer' | 'auditor' | 'read_only'

export type Permission =
  | 'verify_entities'
  | 'access_supplier_data'
  | 'issue_drug_recalls'
  | 'manage_roles'
  | 'access_audit_logs'
  | 'export_reports'
  | 'approve_registrations'

export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface PasswordResetPayload {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

// Entity Types
export type EntityType = 'pharmacy' | 'factory' | 'supplier' | 'warehouse'

export type VerificationStatus = 'pending' | 'approved' | 'rejected' | 'needs_edit'

export interface Entity {
  id: string
  name: string
  nameAr: string
  type: EntityType
  licenseNumber: string
  nationalId: string
  email: string
  phone: string
  address: string
  city: string
  governorate: string
  submittedAt: string
  verificationStatus: VerificationStatus
  assignedReviewer?: string
  documents: EntityDocument[]
  notes?: string
}

export interface EntityDocument {
  id: string
  type: 'national_id' | 'license' | 'tax_card' | 'commercial_registry'
  name: string
  url: string
  uploadedAt: string
}

// Staff Types
export interface Staff {
  id: string
  nationalId: string
  email: string
  fullName: string
  fullNameAr: string
  avatar?: string
  employeeId: string
  department: string
  role: Role
  permissions: Permission[]
  isActive: boolean
  phone: string
  joinedAt: string
}

// Audit Log Types
export type AuditAction =
  | 'entity_approved'
  | 'entity_rejected'
  | 'entity_edit_requested'
  | 'staff_created'
  | 'staff_updated'
  | 'staff_deleted'
  | 'role_assigned'
  | 'login'
  | 'logout'
  | 'password_changed'
  | 'drug_recall_issued'

export interface AuditLog {
  id: string
  action: AuditAction
  description: string
  performedBy: string
  performedByName: string
  targetId?: string
  targetType?: string
  metadata?: Record<string, unknown>
  ipAddress: string
  timestamp: string
}

// Drug Recall Types
export interface DrugRecall {
  id: string
  drugName: string
  drugNameAr: string
  batchNumber: string
  manufacturer: string
  reason: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  affectedEntities: string[]
  issuedBy: string
  issuedByName: string
  issuedAt: string
  status: 'active' | 'resolved'
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  isRead: boolean
  link?: string
  createdAt: string
}

// Statistics Types
export interface DashboardStats {
  totalEntities: number
  pendingApprovals: number
  approvedThisMonth: number
  rejectedThisMonth: number
  totalStaff: number
  activeRecalls: number
  entitiesByType: {
    pharmacies: number
    factories: number
    suppliers: number
    warehouses: number
  }
  approvalTrend: {
    month: string
    approved: number
    rejected: number
    pending: number
  }[]
  recentActivity: AuditLog[]
}

// API Response Types
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Table Types
export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (item: T) => React.ReactNode
}

export interface TableFilter {
  key: string
  label: string
  options: { value: string; label: string }[]
}
