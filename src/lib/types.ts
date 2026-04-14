
// Tipos para el sistema de mantenimiento

export type MachineCondition = 'operativa' | 'inoperativa' | 'operativa_con_observaciones'

export type MaintenanceType = 'preventivo' | 'correctivo'

export type MachineType = 'contadora' | 'clasificadora' | 'detectora' | 'empaquetadora'

export interface Machine {
  id: string
  serialNumber: string
  model: string
  type: MachineType
  condition: MachineCondition
  counter: number
  branch: string
  lastMaintenance: string
  assignedTechnician: string
}

export interface WorkOrder {
  id: string
  otNumber: string
  machineId: string
  machineSerialnumber: string
  machineModel: string
  machineType: MachineType
  maintenanceType: MaintenanceType
  reason: string
  condition: MachineCondition
  date: string
  technicianId: string
  technicianName: string
  branch: string
  status: 'pendiente' | 'en_proceso' | 'completada'
  counter: number
  spareParts?: SparePart[]
}

export interface SparePart {
  id: string
  name: string
  partNumber: string
  quantity: number
  unitPrice: number
}

export interface Technician {
  id: string
  name: string
  email: string
  branch: string
  assignedMachines: string[]
  avatar?: string
}

export interface DashboardStats {
  totalMachines: number
  operative: number
  inoperative: number
  withObservations: number
  pendingOTs: number
  completedOTsThisMonth: number
  preventiveMaintenance: number
  correctiveMaintenance: number
}
