'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Clock, CheckCircle, Loader2 } from 'lucide-react'
import type { WorkOrder } from '@/lib/types'
import { cn } from '@/lib/utils'

interface WorkOrdersListProps {
  workOrders: WorkOrder[]
}

const statusConfig = {
  pendiente: {
    label: 'Pendiente',
    icon: Clock,
    className: 'bg-status-observation/20 text-status-observation border-status-observation/30'
  },
  en_proceso: {
    label: 'En Proceso',
    icon: Loader2,
    className: 'bg-maintenance-preventive/20 text-maintenance-preventive border-maintenance-preventive/30'
  },
  completada: {
    label: 'Completada',
    icon: CheckCircle,
    className: 'bg-status-operative/20 text-status-operative border-status-operative/30'
  }
}

const maintenanceTypeConfig = {
  preventivo: {
    label: 'Preventivo',
    className: 'bg-maintenance-preventive/20 text-maintenance-preventive border-maintenance-preventive/30'
  },
  correctivo: {
    label: 'Correctivo',
    className: 'bg-maintenance-corrective/20 text-maintenance-corrective border-maintenance-corrective/30'
  }
}

export function UserWorkOrdersList({ workOrders }: WorkOrdersListProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Órdenes de Trabajo Recientes
        </CardTitle>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
          Ver todas
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {workOrders.map((order) => {
            const status = statusConfig[order.status]
            const StatusIcon = status.icon
            const maintenanceType = maintenanceTypeConfig[order.maintenanceType]

            return (
              <div
                key={order.id}
                className="flex items-center justify-between gap-4 p-4 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg',
                    order.status === 'en_proceso' ? 'bg-maintenance-preventive/20' : 'bg-muted'
                  )}>
                    <StatusIcon className={cn(
                      'h-5 w-5',
                      order.status === 'pendiente' && 'text-status-observation',
                      order.status === 'en_proceso' && 'text-maintenance-preventive animate-spin',
                      order.status === 'completada' && 'text-status-operative'
                    )} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">{order.otNumber}</p>
                      <Badge variant="outline" className={maintenanceType.className}>
                        {maintenanceType.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{order.machineModel}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{order.reason}</p>
                  </div>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1">
                  <Badge variant="outline" className={status.className}>
                    {status.label}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.date).toLocaleDateString('es-PE', {
                      day: 'numeric',
                      month: 'short'
                    })}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
