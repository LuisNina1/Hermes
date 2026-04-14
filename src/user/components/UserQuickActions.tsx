'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Plus,
  FileText,
  QrCode,
  Calendar,
  Package
} from 'lucide-react'

export function UserQuickActions() {
  const actions = [
    {
      label: 'Nueva OT',
      description: 'Crear orden de trabajo',
      icon: Plus,
      variant: 'default' as const,
      className: 'bg-primary hover:bg-primary/90 text-primary-foreground'
    },
    {
      label: 'Generar Reporte',
      description: 'Exportar informe PDF',
      icon: FileText,
      variant: 'secondary' as const,
      className: 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
    },
    {
      label: 'Escanear QR',
      description: 'Identificar máquina',
      icon: QrCode,
      variant: 'outline' as const,
      className: 'border-border hover:bg-muted text-foreground'
    },
    {
      label: 'Programar Mtto.',
      description: 'Agendar preventivo',
      icon: Calendar,
      variant: 'outline' as const,
      className: 'border-border hover:bg-muted text-foreground'
    },
    {
      label: 'Solicitar Repuesto',
      description: 'Pedido de piezas',
      icon: Package,
      variant: 'outline' as const,
      className: 'border-border hover:bg-muted text-foreground'
    },
  ]

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Acciones Rápidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant={action.variant}
              className={`flex h-auto flex-col items-center gap-2 p-4 ${action.className}`}
            >
              <action.icon className="h-6 w-6" />
              <div className="text-center">
                <p className="text-sm font-medium">{action.label}</p>
                <p className="text-xs opacity-80">{action.description}</p>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
