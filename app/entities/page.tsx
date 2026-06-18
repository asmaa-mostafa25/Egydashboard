'use client'

import { motion } from 'framer-motion'
import {
  Building2,
  Factory,
  Truck,
  Warehouse,
  MapPin,
  Mail,
  Phone,
  Calendar,
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatusBadge } from '@/components/status-badge'
import { useEntityStore } from '@/store'
import { format } from 'date-fns'

const entityTypeIcons: Record<string, typeof Building2> = {
  pharmacy: Building2,
  factory: Factory,
  supplier: Truck,
  warehouse: Warehouse,
}

const entityTypeColors: Record<string, string> = {
  pharmacy: 'bg-chart-2/20 text-chart-2',
  factory: 'bg-chart-4/20 text-chart-4',
  supplier: 'bg-success/20 text-success',
  warehouse: 'bg-warning/20 text-warning',
}

export default function EntitiesPage() {
  const { entities } = useEntityStore()

  const approvedEntities = entities.filter(e => e.verificationStatus === 'approved')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Entities Directory</h1>
          <p className="text-muted-foreground">
            Browse all registered and approved healthcare entities
          </p>
        </div>

        {/* Entity Type Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { type: 'pharmacy', label: 'Pharmacies', icon: Building2 },
            { type: 'factory', label: 'Factories', icon: Factory },
            { type: 'supplier', label: 'Suppliers', icon: Truck },
            { type: 'warehouse', label: 'Warehouses', icon: Warehouse },
          ].map((item, index) => {
            const count = entities.filter(e => e.type === item.type).length
            return (
              <motion.div
                key={item.type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg p-2 ${entityTypeColors[item.type]}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{count}</p>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Entities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {entities.map((entity, index) => {
            const Icon = entityTypeIcons[entity.type] || Building2
            return (
              <motion.div
                key={entity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 transition-all hover:border-gold/30"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-xl p-3 ${entityTypeColors[entity.type]}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{entity.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{entity.type}</p>
                    </div>
                  </div>
                  <StatusBadge status={entity.verificationStatus} />
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground font-mono">
                      {entity.licenseNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{entity.city}, {entity.governorate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{entity.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{entity.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Submitted {format(new Date(entity.submittedAt), 'MMM d, yyyy')}</span>
                  </div>
                </div>

                {/* Assigned Reviewer */}
                {entity.assignedReviewer && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground">Assigned to</p>
                    <p className="text-sm font-medium text-foreground">{entity.assignedReviewer}</p>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        {entities.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Entities Found</h3>
            <p className="text-muted-foreground">
              There are no registered entities in the directory yet.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
