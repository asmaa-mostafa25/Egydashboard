import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Notification, Entity, Staff, AuditLog, DrugRecall } from '@/types'
import { mockUser, mockEntities, mockStaff, mockAuditLogs, mockDrugRecalls, mockNotifications, mockDashboardStats } from '@/mocks/data'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  showFirstLoginModal: boolean
  login: (nationalId: string, password: string) => Promise<boolean>
  logout: () => void
  completeFirstLogin: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      showFirstLoginModal: false,
      login: async (nationalId: string, password: string) => {
        set({ isLoading: true })
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500))
        
        if (nationalId && password) {
          const user = { ...mockUser, nationalId }
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            showFirstLoginModal: user.isFirstLogin,
          })
          return true
        }
        set({ isLoading: false })
        return false
      },
      logout: () => {
        set({ user: null, isAuthenticated: false, showFirstLoginModal: false })
      },
      completeFirstLogin: () => {
        set((state) => ({
          showFirstLoginModal: false,
          user: state.user ? { ...state.user, isFirstLogin: false } : null,
        }))
      },
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'auth-storage',
    }
  )
)

interface NotificationState {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter((n) => !n.isRead).length,
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadCount: state.notifications.filter((n) => !n.isRead && n.id !== id).length,
    })),
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    })),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: String(state.notifications.length + 1),
          createdAt: new Date().toISOString(),
        },
        ...state.notifications,
      ],
      unreadCount: state.unreadCount + 1,
    })),
}))

interface EntityState {
  entities: Entity[]
  selectedEntity: Entity | null
  isLoading: boolean
  setEntities: (entities: Entity[]) => void
  selectEntity: (entity: Entity | null) => void
  updateEntityStatus: (id: string, status: Entity['verificationStatus'], notes?: string) => void
}

export const useEntityStore = create<EntityState>((set) => ({
  entities: mockEntities,
  selectedEntity: null,
  isLoading: false,
  setEntities: (entities) => set({ entities }),
  selectEntity: (entity) => set({ selectedEntity: entity }),
  updateEntityStatus: (id, status, notes) =>
    set((state) => ({
      entities: state.entities.map((e) =>
        e.id === id ? { ...e, verificationStatus: status, notes } : e
      ),
    })),
}))

interface StaffState {
  staff: Staff[]
  selectedStaff: Staff | null
  isLoading: boolean
  setStaff: (staff: Staff[]) => void
  selectStaff: (staff: Staff | null) => void
  addStaff: (staff: Omit<Staff, 'id'>) => void
  updateStaff: (id: string, updates: Partial<Staff>) => void
  deleteStaff: (id: string) => void
}

export const useStaffStore = create<StaffState>((set) => ({
  staff: mockStaff,
  selectedStaff: null,
  isLoading: false,
  setStaff: (staff) => set({ staff }),
  selectStaff: (staff) => set({ selectedStaff: staff }),
  addStaff: (newStaff) =>
    set((state) => ({
      staff: [...state.staff, { ...newStaff, id: String(state.staff.length + 1) }],
    })),
  updateStaff: (id, updates) =>
    set((state) => ({
      staff: state.staff.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    })),
  deleteStaff: (id) =>
    set((state) => ({
      staff: state.staff.filter((s) => s.id !== id),
    })),
}))

interface AuditState {
  logs: AuditLog[]
  isLoading: boolean
  addLog: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void
}

export const useAuditStore = create<AuditState>((set) => ({
  logs: mockAuditLogs,
  isLoading: false,
  addLog: (log) =>
    set((state) => ({
      logs: [
        {
          ...log,
          id: String(state.logs.length + 1),
          timestamp: new Date().toISOString(),
        },
        ...state.logs,
      ],
    })),
}))

interface DrugRecallState {
  recalls: DrugRecall[]
  selectedRecall: DrugRecall | null
  isLoading: boolean
  addRecall: (recall: Omit<DrugRecall, 'id' | 'issuedAt'>) => void
  updateRecallStatus: (id: string, status: DrugRecall['status']) => void
}

export const useDrugRecallStore = create<DrugRecallState>((set) => ({
  recalls: mockDrugRecalls,
  selectedRecall: null,
  isLoading: false,
  addRecall: (recall) =>
    set((state) => ({
      recalls: [
        {
          ...recall,
          id: String(state.recalls.length + 1),
          issuedAt: new Date().toISOString(),
        },
        ...state.recalls,
      ],
    })),
  updateRecallStatus: (id, status) =>
    set((state) => ({
      recalls: state.recalls.map((r) => (r.id === id ? { ...r, status } : r)),
    })),
}))

interface DashboardState {
  stats: typeof mockDashboardStats
  isLoading: boolean
  refreshStats: () => Promise<void>
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: mockDashboardStats,
  isLoading: false,
  refreshStats: async () => {
    set({ isLoading: true })
    await new Promise((resolve) => setTimeout(resolve, 1000))
    set({ stats: mockDashboardStats, isLoading: false })
  },
}))

interface UIState {
  sidebarOpen: boolean
  darkMode: boolean
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  toggleDarkMode: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      darkMode: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'ui-storage',
    }
  )
)
