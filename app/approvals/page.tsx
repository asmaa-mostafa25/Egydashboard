'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Building2,
  Factory,
  Truck,
  Warehouse,
  Eye,
  CheckCircle,
  XCircle,
  Edit,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DataTable } from '@/components/data-table'
import { StatusBadge } from '@/components/status-badge'
import { DocumentModal } from '@/components/document-modal'
import { ConfirmModal } from '@/components/confirm-modal'
import { useToast } from '@/components/toast-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useEntityStore, useAuditStore, useAuthStore } from '@/store'
import type { Entity } from '@/types'
import { format } from 'date-fns'

const entityTypeIcons: Record<string, typeof Building2> = {
  pharmacy: Building2,
  factory: Factory,
  supplier: Truck,
  warehouse: Warehouse,
}

export default function ApprovalsPage() {
  const { entities, updateEntityStatus, selectEntity, selectedEntity } = useEntityStore()
  const { addLog } = useAuditStore()
  const { user } = useAuthStore()
  const { addToast } = useToast()

  const [showDocumentModal, setShowDocumentModal] = useState(false)
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean
    type: 'approve' | 'reject' | 'edit'
    entity: Entity | null
  }>({ isOpen: false, type: 'approve', entity: null })
  const [editNotes, setEditNotes] = useState('')

  const handleViewDocuments = (entity: Entity) => {
    selectEntity(entity)
    setShowDocumentModal(true)
  }

  const handleAction = (type: 'approve' | 'reject' | 'edit', entity: Entity) => {
    setConfirmModal({ isOpen: true, type, entity })
    if (type === 'edit') {
      setEditNotes('')
    }
  }

  const confirmAction = () => {
    if (!confirmModal.entity || !user) return

    const { type, entity } = confirmModal
    let status: Entity['verificationStatus']
    let action: string
    let toastType: 'success' | 'error' | 'warning'

    switch (type) {
      case 'approve':
        status = 'approved'
        action = 'entity_approved'
        toastType = 'success'
        break
      case 'reject':
        status = 'rejected'
        action = 'entity_rejected'
        toastType = 'error'
        break
      case 'edit':
        status = 'needs_edit'
        action = 'entity_edit_requested'
        toastType = 'warning'
        break
    }

    updateEntityStatus(entity.id, status, type === 'edit' ? editNotes : undefined)
    
    addLog({
      action: action as 'entity_approved' | 'entity_rejected' | 'entity_edit_requested',
      description: `${type === 'approve' ? 'Approved' : type === 'reject' ? 'Rejected' : 'Requested edits for'} entity: ${entity.name}`,
      performedBy: user.id,
      performedByName: user.fullName,
      targetId: entity.id,
      targetType: 'entity',
      ipAddress: user.lastLoginIp,
    })

    addToast({
      title: type === 'approve' ? 'Entity Approved' : type === 'reject' ? 'Entity Rejected' : 'Edit Requested',
      message: `${entity.name} has been ${type === 'approve' ? 'approved' : type === 'reject' ? 'rejected' : 'marked for edits'}`,
      type: toastType,
    })

    setConfirmModal({ isOpen: false, type: 'approve', entity: null })
    setShowDocumentModal(false)
  }

  const columns = [
    {
      key: 'name',
      label: 'Entity',
      sortable: true,
      render: (entity: Entity) => {
        const Icon = entityTypeIcons[entity.type] || Building2
        return (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/20">
              <Icon className="h-5 w-5 text-gold" />
            </div>
            <div>
              <p className="font-medium text-foreground">{entity.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{entity.type}</p>
            </div>
          </div>
        )
      },
    },
    {
      key: 'licenseNumber',
      label: 'License No.',
      sortable: true,
      render: (entity: Entity) => (
        <span className="font-mono text-sm">{entity.licenseNumber}</span>
      ),
    },
    {
      key: 'nationalId',
      label: 'National ID',
      sortable: true,
      render: (entity: Entity) => (
        <span className="font-mono text-sm">{entity.nationalId}</span>
      ),
    },
    {
      key: 'submittedAt',
      label: 'Submitted',
      sortable: true,
      render: (entity: Entity) => (
        <span className="text-sm text-muted-foreground">
          {format(new Date(entity.submittedAt), 'MMM d, yyyy')}
        </span>
      ),
    },
    {
      key: 'verificationStatus',
      label: 'Status',
      sortable: true,
      render: (entity: Entity) => (
        <StatusBadge status={entity.verificationStatus} />
      ),
    },
    {
      key: 'assignedReviewer',
      label: 'Reviewer',
      render: (entity: Entity) => (
        <span className="text-sm text-muted-foreground">
          {entity.assignedReviewer || 'Unassigned'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (entity: Entity) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleViewDocuments(entity)}
            className="h-8 w-8 p-0"
            title="View Documents"
          >
            <Eye className="h-4 w-4" />
          </Button>
          {entity.verificationStatus === 'pending' && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleAction('approve', entity)}
                className="h-8 w-8 p-0 text-success hover:text-success hover:bg-success/10"
                title="Approve"
              >
                <CheckCircle className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleAction('reject', entity)}
                className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                title="Reject"
              >
                <XCircle className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleAction('edit', entity)}
                className="h-8 w-8 p-0 text-warning hover:text-warning hover:bg-warning/10"
                title="Request Edit"
              >
                <Edit className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ]

  const filters = [
    {
      key: 'type',
      label: 'Entity Type',
      options: [
        { value: 'pharmacy', label: 'Pharmacy' },
        { value: 'factory', label: 'Factory' },
        { value: 'supplier', label: 'Supplier' },
        { value: 'warehouse', label: 'Warehouse' },
      ],
    },
    {
      key: 'verificationStatus',
      label: 'Status',
      options: [
        { value: 'pending', label: 'Pending' },
        { value: 'approved', label: 'Approved' },
        { value: 'rejected', label: 'Rejected' },
        { value: 'needs_edit', label: 'Needs Edit' },
      ],
    },
  ]

  const handleExport = (format: 'csv' | 'pdf') => {
    addToast({
      title: 'Export Started',
      message: `Exporting data as ${format.toUpperCase()}...`,
      type: 'info',
    })
  }

  const pendingCount = entities.filter(e => e.verificationStatus === 'pending').length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Approval Inbox</h1>
            <p className="text-muted-foreground">
              Review and process entity registration requests
            </p>
          </div>
          {pendingCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-warning/10 border border-warning/20"
            >
              <span className="text-warning font-semibold">{pendingCount}</span>
              <span className="text-sm text-warning">pending approvals</span>
            </motion.div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total', count: entities.length, color: 'bg-chart-2/20 text-chart-2' },
            { label: 'Pending', count: entities.filter(e => e.verificationStatus === 'pending').length, color: 'bg-warning/20 text-warning' },
            { label: 'Approved', count: entities.filter(e => e.verificationStatus === 'approved').length, color: 'bg-success/20 text-success' },
            { label: 'Rejected', count: entities.filter(e => e.verificationStatus === 'rejected').length, color: 'bg-destructive/20 text-destructive' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl p-4"
            >
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color.split(' ')[1]}`}>{stat.count}</p>
            </motion.div>
          ))}
        </div>

        {/* Data Table */}
        <DataTable
          data={entities}
          columns={columns}
          searchPlaceholder="Search by name, license, or national ID..."
          searchKeys={['name', 'licenseNumber', 'nationalId']}
          filters={filters}
          pageSize={10}
          onRowClick={handleViewDocuments}
          onExport={handleExport}
          emptyMessage="No entities found"
        />
      </div>

      {/* Document Modal */}
      <DocumentModal
        isOpen={showDocumentModal}
        onClose={() => {
          setShowDocumentModal(false)
          selectEntity(null)
        }}
        entity={selectedEntity}
        onApprove={() => selectedEntity && handleAction('approve', selectedEntity)}
        onReject={() => selectedEntity && handleAction('reject', selectedEntity)}
        onRequestEdit={() => selectedEntity && handleAction('edit', selectedEntity)}
      />

      {/* Confirm Modals */}
      <ConfirmModal
        isOpen={confirmModal.isOpen && confirmModal.type === 'approve'}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmAction}
        title="Approve Entity"
        message={`Are you sure you want to approve "${confirmModal.entity?.name}"? This action will grant them operational license.`}
        confirmText="Approve"
        variant="success"
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen && confirmModal.type === 'reject'}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmAction}
        title="Reject Entity"
        message={`Are you sure you want to reject "${confirmModal.entity?.name}"? They will need to resubmit their application.`}
        confirmText="Reject"
        variant="danger"
      />

      {/* Request Edit Modal with Notes */}
      {confirmModal.isOpen && confirmModal.type === 'edit' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-md mx-4"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-2">Request Edit</h3>
              <p className="text-muted-foreground mb-4">
                Provide notes for what needs to be corrected:
              </p>
              <Input
                as="textarea"
                placeholder="Enter notes for the entity owner..."
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className="min-h-[100px] bg-secondary border-border mb-4"
              />
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-warning text-navy hover:bg-warning/90"
                  onClick={confirmAction}
                  disabled={!editNotes.trim()}
                >
                  Request Edit
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  )
}
