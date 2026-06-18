'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  FileText,
  Download,
  ExternalLink,
  CreditCard,
  Building2,
  Receipt,
  FileCheck,
  Eye,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Entity, EntityDocument } from '@/types'
import { format } from 'date-fns'

interface DocumentModalProps {
  isOpen: boolean
  onClose: () => void
  entity: Entity | null
  onApprove: () => void
  onReject: () => void
  onRequestEdit: () => void
}

const documentIcons: Record<string, typeof FileText> = {
  national_id: CreditCard,
  license: FileCheck,
  tax_card: Receipt,
  commercial_registry: Building2,
}

const documentLabels: Record<string, string> = {
  national_id: 'National ID Card',
  license: 'License',
  tax_card: 'Tax Registration Card',
  commercial_registry: 'Commercial Registry',
}

export function DocumentModal({
  isOpen,
  onClose,
  entity,
  onApprove,
  onReject,
  onRequestEdit,
}: DocumentModalProps) {
  const [selectedDoc, setSelectedDoc] = useState<EntityDocument | null>(null)

  if (!entity) return null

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
            className="relative z-10 w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden"
          >
            <div className="glass-card rounded-3xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="text-xl font-bold text-foreground">{entity.name}</h2>
                  <p className="text-sm text-muted-foreground capitalize">
                    {entity.type} • License: {entity.licenseNumber}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {/* Entity Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Entity Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">National ID</span>
                        <span className="text-sm font-medium text-foreground">{entity.nationalId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Email</span>
                        <span className="text-sm font-medium text-foreground">{entity.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Phone</span>
                        <span className="text-sm font-medium text-foreground">{entity.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Address</span>
                        <span className="text-sm font-medium text-foreground text-right max-w-[200px]">
                          {entity.address}, {entity.city}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Governorate</span>
                        <span className="text-sm font-medium text-foreground">{entity.governorate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Submitted</span>
                        <span className="text-sm font-medium text-foreground">
                          {format(new Date(entity.submittedAt), 'PPP')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Document Preview Placeholder */}
                  <div className="rounded-2xl bg-secondary/50 p-6 flex flex-col items-center justify-center min-h-[250px]">
                    {selectedDoc ? (
                      <div className="text-center">
                        <div className="mb-4 rounded-xl bg-gold/20 p-4 mx-auto w-fit">
                          <Eye className="h-8 w-8 text-gold" />
                        </div>
                        <p className="font-medium text-foreground mb-2">
                          {documentLabels[selectedDoc.type]}
                        </p>
                        <p className="text-sm text-muted-foreground mb-4">
                          Document preview would display here
                        </p>
                        <div className="flex gap-2 justify-center">
                          <Button variant="outline" size="sm" className="gap-2">
                            <Download className="h-4 w-4" />
                            Download
                          </Button>
                          <Button variant="outline" size="sm" className="gap-2">
                            <ExternalLink className="h-4 w-4" />
                            Open Full
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                          Select a document to preview
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Documents Grid */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Uploaded Documents</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {entity.documents.map((doc) => {
                      const Icon = documentIcons[doc.type] || FileText
                      const isSelected = selectedDoc?.id === doc.id
                      return (
                        <motion.button
                          key={doc.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedDoc(doc)}
                          className={cn(
                            'flex flex-col items-center gap-3 p-4 rounded-xl transition-all',
                            isSelected
                              ? 'bg-gold/20 border-2 border-gold'
                              : 'bg-secondary/50 border-2 border-transparent hover:bg-secondary'
                          )}
                        >
                          <div
                            className={cn(
                              'rounded-lg p-3',
                              isSelected ? 'bg-gold/20' : 'bg-muted'
                            )}
                          >
                            <Icon
                              className={cn(
                                'h-6 w-6',
                                isSelected ? 'text-gold' : 'text-muted-foreground'
                              )}
                            />
                          </div>
                          <span
                            className={cn(
                              'text-xs font-medium text-center',
                              isSelected ? 'text-gold' : 'text-foreground'
                            )}
                          >
                            {documentLabels[doc.type]}
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>

                  {/* Missing Documents Warning */}
                  {entity.documents.length < 4 && (
                    <div className="mt-4 p-4 rounded-xl bg-warning/10 border border-warning/20">
                      <p className="text-sm text-warning">
                        Warning: Some required documents are missing. The entity has submitted{' '}
                        {entity.documents.length} of 4 required documents.
                      </p>
                    </div>
                  )}
                </div>

                {/* Notes */}
                {entity.notes && (
                  <div className="mt-6 p-4 rounded-xl bg-muted">
                    <h4 className="font-medium text-foreground mb-2">Previous Notes</h4>
                    <p className="text-sm text-muted-foreground">{entity.notes}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-border bg-secondary/30">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-warning text-warning hover:bg-warning/10"
                  onClick={onRequestEdit}
                >
                  Request Edit
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-destructive text-destructive hover:bg-destructive/10"
                  onClick={onReject}
                >
                  Reject
                </Button>
                <Button
                  className="flex-1 bg-success text-white hover:bg-success/90"
                  onClick={onApprove}
                >
                  Approve
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
