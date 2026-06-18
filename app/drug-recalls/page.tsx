'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Plus,
  Calendar,
  Building2,
  Package,
  CheckCircle,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatusBadge } from '@/components/status-badge'
import { ConfirmModal } from '@/components/confirm-modal'
import { useToast } from '@/components/toast-provider'
import { Button } from '@/components/ui/button'
import { useDrugRecallStore, useAuditStore, useAuthStore } from '@/store'
import type { DrugRecall } from '@/types'
import { format } from 'date-fns'

const severityColors: Record<string, string> = {
  critical: 'border-destructive bg-destructive/5',
  high: 'border-chart-5 bg-chart-5/5',
  medium: 'border-warning bg-warning/5',
  low: 'border-chart-2 bg-chart-2/5',
}

export default function DrugRecallsPage() {
  const { recalls, updateRecallStatus } = useDrugRecallStore()
  const { addLog } = useAuditStore()
  const { user } = useAuthStore()
  const { addToast } = useToast()

  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean
    recall: DrugRecall | null
  }>({ isOpen: false, recall: null })

  const handleResolve = (recall: DrugRecall) => {
    setConfirmModal({ isOpen: true, recall })
  }

  const confirmResolve = () => {
    if (!confirmModal.recall || !user) return

    updateRecallStatus(confirmModal.recall.id, 'resolved')
    
    addLog({
      action: 'drug_recall_issued',
      description: `Resolved drug recall: ${confirmModal.recall.drugName} - ${confirmModal.recall.batchNumber}`,
      performedBy: user.id,
      performedByName: user.fullName,
      targetId: confirmModal.recall.id,
      targetType: 'drug_recall',
      ipAddress: user.lastLoginIp,
    })

    addToast({
      title: 'Recall Resolved',
      message: `${confirmModal.recall.drugName} recall has been marked as resolved`,
      type: 'success',
    })

    setConfirmModal({ isOpen: false, recall: null })
  }

  const activeRecalls = recalls.filter(r => r.status === 'active')
  const resolvedRecalls = recalls.filter(r => r.status === 'resolved')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Drug Recall Center</h1>
            <p className="text-muted-foreground">
              Manage and track pharmaceutical product recalls
            </p>
          </div>
          <Button className="gap-2 bg-destructive text-white hover:bg-destructive/90">
            <Plus className="h-4 w-4" />
            Issue New Recall
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Recalls', count: recalls.length, color: 'text-foreground' },
            { label: 'Active', count: activeRecalls.length, color: 'text-destructive' },
            { label: 'Critical', count: recalls.filter(r => r.severity === 'critical' && r.status === 'active').length, color: 'text-destructive' },
            { label: 'Resolved', count: resolvedRecalls.length, color: 'text-success' },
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

        {/* Active Recalls */}
        {activeRecalls.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Active Recalls
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {activeRecalls.map((recall, index) => (
                <motion.div
                  key={recall.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass-card rounded-2xl p-6 border-l-4 ${severityColors[recall.severity]}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{recall.drugName}</h3>
                      <p className="text-sm text-muted-foreground">{recall.drugNameAr}</p>
                    </div>
                    <StatusBadge status={recall.severity} />
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Batch:</span>
                      <span className="font-mono text-foreground">{recall.batchNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Manufacturer:</span>
                      <span className="text-foreground">{recall.manufacturer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Issued:</span>
                      <span className="text-foreground">
                        {format(new Date(recall.issuedAt), 'PPP')}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-secondary/50 mb-4">
                    <p className="text-sm font-medium text-foreground mb-1">Reason</p>
                    <p className="text-sm text-muted-foreground">{recall.reason}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      Issued by: <span className="text-foreground">{recall.issuedByName}</span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleResolve(recall)}
                      className="gap-2 bg-success text-white hover:bg-success/90"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Mark Resolved
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Resolved Recalls */}
        {resolvedRecalls.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              Resolved Recalls
            </h2>
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Drug</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Batch</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Manufacturer</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Severity</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Issued</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resolvedRecalls.map((recall) => (
                      <tr key={recall.id} className="border-b border-border/50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-foreground">{recall.drugName}</p>
                            <p className="text-xs text-muted-foreground">{recall.drugNameAr}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono text-sm">{recall.batchNumber}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{recall.manufacturer}</td>
                        <td className="px-6 py-4">
                          <StatusBadge status={recall.severity} />
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {format(new Date(recall.issuedAt), 'MMM d, yyyy')}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status="resolved" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {recalls.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <AlertTriangle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Drug Recalls</h3>
            <p className="text-muted-foreground">
              There are no drug recalls in the system.
            </p>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, recall: null })}
        onConfirm={confirmResolve}
        title="Resolve Recall"
        message={`Are you sure you want to mark the recall for "${confirmModal.recall?.drugName}" as resolved?`}
        confirmText="Mark Resolved"
        variant="success"
      />
    </DashboardLayout>
  )
}
