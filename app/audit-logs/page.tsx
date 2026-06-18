'use client'

import { motion } from 'framer-motion'
import {
  FileText,
  CheckCircle,
  XCircle,
  UserPlus,
  UserMinus,
  Shield,
  LogIn,
  LogOut,
  AlertTriangle,
  Edit,
  Lock,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DataTable } from '@/components/data-table'
import { useToast } from '@/components/toast-provider'
import { useAuditStore } from '@/store'
import type { AuditLog, AuditAction } from '@/types'
import { format } from 'date-fns'

const actionIcons: Record<AuditAction, typeof FileText> = {
  entity_approved: CheckCircle,
  entity_rejected: XCircle,
  entity_edit_requested: Edit,
  staff_created: UserPlus,
  staff_updated: Edit,
  staff_deleted: UserMinus,
  role_assigned: Shield,
  login: LogIn,
  logout: LogOut,
  password_changed: Lock,
  drug_recall_issued: AlertTriangle,
}

const actionColors: Record<AuditAction, string> = {
  entity_approved: 'text-success bg-success/10',
  entity_rejected: 'text-destructive bg-destructive/10',
  entity_edit_requested: 'text-warning bg-warning/10',
  staff_created: 'text-chart-2 bg-chart-2/10',
  staff_updated: 'text-chart-4 bg-chart-4/10',
  staff_deleted: 'text-destructive bg-destructive/10',
  role_assigned: 'text-gold bg-gold/10',
  login: 'text-success bg-success/10',
  logout: 'text-muted-foreground bg-muted',
  password_changed: 'text-warning bg-warning/10',
  drug_recall_issued: 'text-destructive bg-destructive/10',
}

const actionLabels: Record<AuditAction, string> = {
  entity_approved: 'Entity Approved',
  entity_rejected: 'Entity Rejected',
  entity_edit_requested: 'Edit Requested',
  staff_created: 'Staff Created',
  staff_updated: 'Staff Updated',
  staff_deleted: 'Staff Deleted',
  role_assigned: 'Role Assigned',
  login: 'Login',
  logout: 'Logout',
  password_changed: 'Password Changed',
  drug_recall_issued: 'Drug Recall',
}

export default function AuditLogsPage() {
  const { logs } = useAuditStore()
  const { addToast } = useToast()

  const columns = [
    {
      key: 'action',
      label: 'Action',
      sortable: true,
      render: (log: AuditLog) => {
        const Icon = actionIcons[log.action] || FileText
        const colorClass = actionColors[log.action] || 'text-muted-foreground bg-muted'
        return (
          <div className="flex items-center gap-3">
            <div className={`rounded-lg p-2 ${colorClass}`}>
              <Icon className="h-4 w-4" />
            </div>
            <span className="font-medium text-foreground">
              {actionLabels[log.action] || log.action}
            </span>
          </div>
        )
      },
    },
    {
      key: 'description',
      label: 'Description',
      render: (log: AuditLog) => (
        <p className="text-sm text-muted-foreground max-w-md truncate">
          {log.description}
        </p>
      ),
    },
    {
      key: 'performedByName',
      label: 'Performed By',
      sortable: true,
      render: (log: AuditLog) => (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/20 text-gold text-xs font-semibold">
            {log.performedByName.charAt(0)}
          </div>
          <span className="text-sm text-foreground">{log.performedByName}</span>
        </div>
      ),
    },
    {
      key: 'ipAddress',
      label: 'IP Address',
      render: (log: AuditLog) => (
        <span className="font-mono text-sm text-muted-foreground">{log.ipAddress}</span>
      ),
    },
    {
      key: 'timestamp',
      label: 'Timestamp',
      sortable: true,
      render: (log: AuditLog) => (
        <div className="text-sm">
          <p className="text-foreground">{format(new Date(log.timestamp), 'MMM d, yyyy')}</p>
          <p className="text-muted-foreground">{format(new Date(log.timestamp), 'HH:mm:ss')}</p>
        </div>
      ),
    },
  ]

  const filters = [
    {
      key: 'action',
      label: 'Action Type',
      options: [
        { value: 'entity_approved', label: 'Entity Approved' },
        { value: 'entity_rejected', label: 'Entity Rejected' },
        { value: 'entity_edit_requested', label: 'Edit Requested' },
        { value: 'staff_created', label: 'Staff Created' },
        { value: 'staff_updated', label: 'Staff Updated' },
        { value: 'staff_deleted', label: 'Staff Deleted' },
        { value: 'role_assigned', label: 'Role Assigned' },
        { value: 'login', label: 'Login' },
        { value: 'drug_recall_issued', label: 'Drug Recall' },
      ],
    },
  ]

  const handleExport = (format: 'csv' | 'pdf') => {
    addToast({
      title: 'Export Started',
      message: `Exporting audit logs as ${format.toUpperCase()}...`,
      type: 'info',
    })
  }

  // Calculate stats
  const today = new Date()
  const todayLogs = logs.filter(
    (log) => new Date(log.timestamp).toDateString() === today.toDateString()
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Audit Logs</h1>
          <p className="text-muted-foreground">
            Track all system activities and user actions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Entries', count: logs.length, color: 'text-foreground' },
            { label: 'Today', count: todayLogs.length, color: 'text-chart-2' },
            { label: 'Approvals', count: logs.filter(l => l.action === 'entity_approved').length, color: 'text-success' },
            { label: 'Rejections', count: logs.filter(l => l.action === 'entity_rejected').length, color: 'text-destructive' },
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

        {/* Data Table */}
        <DataTable
          data={logs}
          columns={columns}
          searchPlaceholder="Search logs..."
          searchKeys={['description', 'performedByName', 'ipAddress']}
          filters={filters}
          pageSize={15}
          onExport={handleExport}
          emptyMessage="No audit logs found"
        />
      </div>
    </DashboardLayout>
  )
}
