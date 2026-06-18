import axios from 'axios'
import type {
  User,
  Entity,
  Staff,
  AuditLog,
  DrugRecall,
  Notification,
  DashboardStats,
  LoginCredentials,
  PasswordResetPayload,
  ApiResponse,
  PaginatedResponse,
} from '@/types'

// Create axios instance with default config
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> => {
    // In dev (localhost) allow any credentials and return a fake token for testing
    if (typeof window !== 'undefined' && (window.location.hostname.includes('localhost') || window.location.hostname === '127.0.0.1' || window.location.hostname === '::1' || process.env.NEXT_PUBLIC_DEV_LOGIN === 'true')) {
      const fakeUser: User = {
        id: 'dev-user',
        nationalId: '',
        email: credentials.email || 'dev@example.com',
        fullName: 'Developer',
        fullNameAr: 'المطور',
        avatar: '',
        employeeId: 'DEV001',
        department: 'Development',
        role: 'super_admin',
        permissions: [],
        isFirstLogin: false,
        isActive: true,
        mfaEnabled: false,
        lastLoginIp: '127.0.0.1',
        lastLoginDevice: 'local-dev',
        lastLoginAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      }
      return Promise.resolve({ data: { user: fakeUser, token: 'dev-token' }, message: 'Local dev login', success: true })
    }

    const response = await api.post('/auth/login', credentials)
    return response.data
  },
  logout: async (): Promise<ApiResponse<null>> => {
    const response = await api.post('/auth/logout')
    return response.data
  },
  resetPassword: async (payload: PasswordResetPayload): Promise<ApiResponse<null>> => {
    const response = await api.post('/auth/reset-password', payload)
    return response.data
  },
  getProfile: async (): Promise<ApiResponse<User>> => {
    const response = await api.get('/auth/profile')
    return response.data
  },
  updateProfile: async (data: Partial<User>): Promise<ApiResponse<User>> => {
    const response = await api.put('/auth/profile', data)
    return response.data
  },
}

// Entities API
export const entitiesApi = {
  getAll: async (params?: {
    page?: number
    pageSize?: number
    type?: string
    status?: string
    search?: string
  }): Promise<PaginatedResponse<Entity>> => {
    const response = await api.get('/entities', { params })
    return response.data
  },
  getById: async (id: string): Promise<ApiResponse<Entity>> => {
    const response = await api.get(`/entities/${id}`)
    return response.data
  },
  approve: async (id: string): Promise<ApiResponse<Entity>> => {
    const response = await api.post(`/entities/${id}/approve`)
    return response.data
  },
  reject: async (id: string, reason: string): Promise<ApiResponse<Entity>> => {
    const response = await api.post(`/entities/${id}/reject`, { reason })
    return response.data
  },
  requestEdit: async (id: string, notes: string): Promise<ApiResponse<Entity>> => {
    const response = await api.post(`/entities/${id}/request-edit`, { notes })
    return response.data
  },
}

// Staff API
export const staffApi = {
  getAll: async (params?: {
    page?: number
    pageSize?: number
    role?: string
    department?: string
    search?: string
  }): Promise<PaginatedResponse<Staff>> => {
    const response = await api.get('/staff', { params })
    return response.data
  },
  getById: async (id: string): Promise<ApiResponse<Staff>> => {
    const response = await api.get(`/staff/${id}`)
    return response.data
  },
  create: async (data: Omit<Staff, 'id'>): Promise<ApiResponse<Staff>> => {
    const response = await api.post('/staff', data)
    return response.data
  },
  update: async (id: string, data: Partial<Staff>): Promise<ApiResponse<Staff>> => {
    const response = await api.put(`/staff/${id}`, data)
    return response.data
  },
  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/staff/${id}`)
    return response.data
  },
  assignRole: async (id: string, role: string, permissions: string[]): Promise<ApiResponse<Staff>> => {
    const response = await api.post(`/staff/${id}/assign-role`, { role, permissions })
    return response.data
  },
}

// Audit API
export const auditApi = {
  getAll: async (params?: {
    page?: number
    pageSize?: number
    action?: string
    startDate?: string
    endDate?: string
  }): Promise<PaginatedResponse<AuditLog>> => {
    const response = await api.get('/audit', { params })
    return response.data
  },
}

// Drug Recalls API
export const drugRecallsApi = {
  getAll: async (params?: {
    page?: number
    pageSize?: number
    status?: string
    severity?: string
  }): Promise<PaginatedResponse<DrugRecall>> => {
    const response = await api.get('/drug-recalls', { params })
    return response.data
  },
  create: async (data: Omit<DrugRecall, 'id' | 'issuedAt'>): Promise<ApiResponse<DrugRecall>> => {
    const response = await api.post('/drug-recalls', data)
    return response.data
  },
  resolve: async (id: string): Promise<ApiResponse<DrugRecall>> => {
    const response = await api.post(`/drug-recalls/${id}/resolve`)
    return response.data
  },
}

// Notifications API
export const notificationsApi = {
  getAll: async (): Promise<ApiResponse<Notification[]>> => {
    const response = await api.get('/notifications')
    return response.data
  },
  markAsRead: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.post(`/notifications/${id}/read`)
    return response.data
  },
  markAllAsRead: async (): Promise<ApiResponse<null>> => {
    const response = await api.post('/notifications/read-all')
    return response.data
  },
}

// Dashboard API
export const dashboardApi = {
  getStats: async (): Promise<ApiResponse<DashboardStats>> => {
    const response = await api.get('/dashboard/stats')
    return response.data
  },
}

export default api
