'use client'

import { Card, CardContent } from '@/components/ui/card'
import {
  Cpu,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react'
import type { DashboardStats } from '@/lib/types'

interface StatsCardsProps {
  stats: DashboardStats
}

export function StatsCards({ stats }: StatsCardsProps) {
  const statItems = [
    {
      label: 'Total Máquinas',
      value: stats.totalMachines,
      icon: Cpu,
      color: 'text-secondary',
      bgColor: 'bg-secondary/20'
    },
    {
      label: 'Operativas',
      value: stats.operative,
      icon: CheckCircle2,
      color: 'text-status-operative',
      bgColor: 'bg-status-operative/20'
    },
    {
      label: 'Inoperativas',
      value: stats.inoperative,
      icon: XCircle,
      color: 'text-status-inoperative',
      bgColor: 'bg-status-inoperative/20'
    },
    {
      label: 'Con Observaciones',
      value: stats.withObservations,
      icon: AlertTriangle,
      color: 'text-status-observation',
      bgColor: 'bg-status-observation/20'
    },

  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
      {statItems.map((item) => (
        <Card key={item.label} className="border-border bg-card hover:bg-muted/50 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.bgColor}`}>
                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
