'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  UserPlus,
  Edit,
  Trash2,
  Shield,
  Mail,
  Phone,
  Calendar,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DataTable } from '@/components/data-table'
import { StatusBadge } from '@/components/status-badge'
import { StaffModal } from '@/components/staff-modal'
import { ConfirmModal } from '@/components/confirm-modal'
import { useToast } from '@/components/toast-provider'
import { Button } from '@/components/ui/button'
import { useStaffStore, useAuditStore, useAuthStore } from '@/store'
import type { Staff } from '@/types'
import { format } from 'date-fns'

const roleColors: Record<string, string> = {
  super_admin: 'bg-gold/20 text-gold',
  reviewer: 'bg-chart-2/20 text-chart-2',
  auditor: 'bg-chart-4/20 text-chart-4',
  read_only: 'bg-muted text-muted-foreground',
}

const roleLabels: Record<string, string> = {
  super_admin: 'Super Admin',
  reviewer: 'Reviewer',
  auditor: 'Auditor',
  read_only: 'Read Only',
}

export default function StaffPage() {
  const { staff, addStaff, updateStaff, deleteStaff, selectStaff, selectedStaff } = useStaffStore()
  const { addLog } = useAuditStore()
  const { user } = useAuthStore()
  const { addToast } = useToast()

  const [showStaffModal, setShowStaffModal] = useState(false)
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [staffToDelete, setStaffToDelete] = useState<Staff | null>(null)

  const handleCreate = () => {
    setModalMode('create')
    selectStaff(null)
    setShowStaffModal(true)
  }

  const handleEdit = (staffMember: Staff) => {
    setModalMode('edit')
    selectStaff(staffMember)
    setShowStaffModal(true)
  }

  const handleDelete = (staffMember: Staff) => {
    setStaffToDelete(staffMember)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (!staffToDelete || !user) return

    deleteStaff(staffToDelete.id)
    
    addLog({
      action: 'staff_deleted',
      description: `Deleted staff member: ${staffToDelete.fullName}`,
      performedBy: user.id,
      performedByName: user.fullName,
      targetId: staffToDelete.id,
      targetType: 'staff',
      ipAddress: user.lastLoginIp,
    })

    addToast({
      title: 'Staff Member Deleted',
      message: `${staffToDelete.fullName} has been removed from the system`,
      type: 'success',
    })

    setShowDeleteModal(false)
    setStaffToDelete(null)
  }

  const handleSubmit = (data: Omit<Staff, 'id' | 'joinedAt'>) => {
    if (!user) return

    if (modalMode === 'create') {
      addStaff({
        ...data,
        joinedAt: new Date().toISOString(),
      })
      
      addLog({
        action: 'staff_created',
        description: `Created new staff member: ${data.fullName}`,
        performedBy: user.id,
        performedByName: user.fullName,
        targetType: 'staff',
        ipAddress: user.lastLoginIp,
      })

      addToast({
        title: 'Staff Member Added',
        message: `${data.fullName} has been added to the team`,
        type: 'success',
      })
    } else if (selectedStaff) {
      updateStaff(selectedStaff.id, data)
      
      addLog({
        action: 'staff_updated',
        description: `Updated staff member: ${data.fullName}`,
        performedBy: user.id,
        performedByName: user.fullName,
        targetId: selectedStaff.id,
        targetType: 'staff',
        ipAddress: user.lastLoginIp,
      })

      addToast({
        title: 'Staff Member Updated',
        message: `${data.fullName}'s information has been updated`,
        type: 'success',
      })
    }

    setShowStaffModal(false)
    selectStaff(null)
  }

  const columns = [
    {
      key: 'fullName',
      label: 'Employee',
      sortable: true,
      render: (staffMember: Staff) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold font-semibold">
            {staffMember.fullName.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-foreground">{staffMember.fullName}</p>
            <p className="text-xs text-muted-foreground">{staffMember.employeeId}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      label: 'Contact',
      render: (staffMember: Staff) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm">
            <Mail className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">{staffMember.email}</span>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Phone className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">{staffMember.phone}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'department',
      label: 'Department',
      sortable: true,
      render: (staffMember: Staff) => (
        <span className="text-sm text-foreground">{staffMember.department}</span>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (staffMember: Staff) => (
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-muted-foreground" />
          <span className={`px-2 py-1 rounded-lg text-xs font-medium ${roleColors[staffMember.role]}`}>
            {roleLabels[staffMember.role]}
          </span>
        </div>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      sortable: true,
      render: (staffMember: Staff) => (
        <StatusBadge status={staffMember.isActive ? 'active' : 'inactive'} />
      ),
    },
    {
      key: 'joinedAt',
      label: 'Joined',
      sortable: true,
      render: (staffMember: Staff) => (
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {format(new Date(staffMember.joinedAt), 'MMM d, yyyy')}
        </div>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (staffMember: Staff) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              handleEdit(staffMember)
            }}
            className="h-8 w-8 p-0"
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              handleDelete(staffMember)
            }}
            className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  const filters = [
    {
      key: 'role',
      label: 'Role',
      options: [
        { value: 'super_admin', label: 'Super Admin' },
        { value: 'reviewer', label: 'Reviewer' },
        { value: 'auditor', label: 'Auditor' },
        { value: 'read_only', label: 'Read Only' },
      ],
    },
    {
      key: 'department',
      label: 'Department',
      options: [
        { value: 'Healthcare Licensing', label: 'Healthcare Licensing' },
        { value: 'Entity Verification', label: 'Entity Verification' },
        { value: 'Compliance & Audit', label: 'Compliance & Audit' },
        { value: 'Data Entry', label: 'Data Entry' },
      ],
    },
  ]

  const handleExport = (format: 'csv' | 'pdf') => {
    addToast({
      title: 'Export Started',
      message: `Exporting staff data as ${format.toUpperCase()}...`,
      type: 'info',
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Staff Management</h1>
            <p className="text-muted-foreground">
              Manage employees and their access permissions
            </p>
          </div>
          <Button onClick={handleCreate} className="gap-2 bg-gold text-navy hover:bg-gold/90">
            <UserPlus className="h-4 w-4" />
            Add Employee
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Staff', count: staff.length, icon: Users, color: 'text-foreground' },
            { label: 'Active', count: staff.filter(s => s.isActive).length, icon: Shield, color: 'text-success' },
            { label: 'Admins', count: staff.filter(s => s.role === 'super_admin').length, icon: Shield, color: 'text-gold' },
            { label: 'Reviewers', count: staff.filter(s => s.role === 'reviewer').length, icon: Shield, color: 'text-chart-2' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-secondary p-2">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Data Table */}
        <DataTable
          data={staff}
          columns={columns}
          searchPlaceholder="Search by name, email, or employee ID..."
          searchKeys={['fullName', 'email', 'employeeId']}
          filters={filters}
          pageSize={10}
          onRowClick={handleEdit}
          onExport={handleExport}
          emptyMessage="No staff members found"
        />
      </div>

      {/* Staff Modal */}
      <StaffModal
        isOpen={showStaffModal}
        onClose={() => {
          setShowStaffModal(false)
          selectStaff(null)
        }}
        onSubmit={handleSubmit}
        staff={selectedStaff}
        mode={modalMode}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setStaffToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Employee"
        message={`Are you sure you want to remove "${staffToDelete?.fullName}" from the system? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />
    </DashboardLayout>
  )
}
