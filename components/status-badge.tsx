'use client'

import { cn } from '@/lib/utils'
import type { VerificationStatus } from '@/types'

interface StatusBadgeProps {
  status: VerificationStatus | string
  className?: string
}

const statusConfig: Record<string, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-warning/20 text-warning border-warning/30',
  },
  approved: {
    label: 'Approved',
    className: 'bg-success/20 text-success border-success/30',
  },
  rejected: {
    label: 'Rejected',
    className: 'bg-destructive/20 text-destructive border-destructive/30',
  },
  needs_edit: {
    label: 'Needs Edit',
    className: 'bg-chart-2/20 text-chart-2 border-chart-2/30',
  },
  active: {
    label: 'Active',
    className: 'bg-success/20 text-success border-success/30',
  },
  inactive: {
    label: 'Inactive',
    className: 'bg-muted text-muted-foreground border-muted',
  },
  resolved: {
    label: 'Resolved',
    className: 'bg-muted text-muted-foreground border-muted',
  },
  critical: {
    label: 'Critical',
    className: 'bg-destructive/20 text-destructive border-destructive/30',
  },
  high: {
    label: 'High',
    className: 'bg-chart-5/20 text-chart-5 border-chart-5/30',
  },
  medium: {
    label: 'Medium',
    className: 'bg-warning/20 text-warning border-warning/30',
  },
  low: {
    label: 'Low',
    className: 'bg-chart-2/20 text-chart-2 border-chart-2/30',
  },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    className: 'bg-muted text-muted-foreground border-muted',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
