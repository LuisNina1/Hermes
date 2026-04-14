'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Wrench, CheckCircle, AlertCircle, Clock } from 'lucide-react'

interface ActivityItem {
  id: string
  type: 'completed' | 'started' | 'alert' | 'scheduled'
  message: string
  time: string
}

const activities: ActivityItem[] = [
  {
    id: '1',
    type: 'completed',
    message: 'OT-2026-0155 completada exitosamente',
    time: 'Hace 2 horas'
  },
  {
    id: '2',
    type: 'started',
    message: 'Iniciado mtto. correctivo en Cummins JetScan MPS',
    time: 'Hace 4 horas'
  },
  {
    id: '3',
    type: 'alert',
    message: 'Glory USF-51 requiere revisión de sensores',
    time: 'Hace 6 horas'
  },
  {
    id: '4',
    type: 'scheduled',
    message: 'Mtto. preventivo programado para De La Rue DLR 9000',
    time: 'Mañana, 9:00 AM'
  },
]

const activityConfig = {
  completed: {
    icon: CheckCircle,
    iconColor: 'text-status-operative',
    bgColor: 'bg-status-operative/20'
  },
  started: {
    icon: Wrench,
    iconColor: 'text-maintenance-preventive',
    bgColor: 'bg-maintenance-preventive/20'
  },
  alert: {
    icon: AlertCircle,
    iconColor: 'text-status-observation',
    bgColor: 'bg-status-observation/20'
  },
  scheduled: {
    icon: Clock,
    iconColor: 'text-secondary',
    bgColor: 'bg-secondary/20'
  }
}

export function UserActivitySummary() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Actividad Reciente
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {activities.map((activity) => {
            const config = activityConfig[activity.type]
            const Icon = config.icon

            return (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors"
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${config.bgColor}`}>
                  <Icon className={`h-4 w-4 ${config.iconColor}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
