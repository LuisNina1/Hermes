
import type { DashboardStats, Machine, Technician, WorkOrder } from './types'

export const mockTechnician: Technician = {
  id: 'tech-001',
  name: 'Luis Nina',
  email: 'luis.nina@hermes.com.pe',
  branch: 'Sucursal Arequipa',
  assignedMachines: ['maq-001', 'maq-002', 'maq-003', 'maq-004', 'maq-005'],
  avatar: undefined
}

export const mockMachines: Machine[] = [
  {
    id: 'maq-001',
    serialNumber: 'SN-2024-001',
    model: 'JetScan iFX i100',
    type: 'contadora',
    condition: 'operativa',
    counter: 1245890,
    branch: 'Sucursal Lima Centro',
    lastMaintenance: '2026-01-15',
    assignedTechnician: 'tech-001'
  },
  {
    id: 'maq-002',
    serialNumber: 'SN-2024-002',
    model: 'Glory USF-51',
    type: 'clasificadora',
    condition: 'operativa_con_observaciones',
    counter: 892456,
    branch: 'Sucursal Lima Centro',
    lastMaintenance: '2026-01-20',
    assignedTechnician: 'tech-001'
  },
  {
    id: 'maq-003',
    serialNumber: 'SN-2024-003',
    model: 'Cummins JetScan MPS',
    type: 'detectora',
    condition: 'inoperativa',
    counter: 567234,
    branch: 'Sucursal Lima Centro',
    lastMaintenance: '2025-12-10',
    assignedTechnician: 'tech-001'
  },
  {
    id: 'maq-004',
    serialNumber: 'SN-2024-004',
    model: 'De La Rue DLR 9000',
    type: 'empaquetadora',
    condition: 'operativa',
    counter: 234567,
    branch: 'Sucursal Lima Centro',
    lastMaintenance: '2026-01-25',
    assignedTechnician: 'tech-001'
  },
  {
    id: 'maq-005',
    serialNumber: 'SN-2024-005',
    model: 'Kisan K-500F',
    type: 'contadora',
    condition: 'operativa',
    counter: 1876543,
    branch: 'Sucursal Lima Centro',
    lastMaintenance: '2026-02-01',
    assignedTechnician: 'tech-001'
  }
]

export const mockWorkOrders: WorkOrder[] = [
  {
    id: 'wo-001',
    otNumber: 'OT-2026-0156',
    machineId: 'maq-003',
    machineSerialnumber: 'SN-2024-003',
    machineModel: 'Cummins JetScan MPS',
    machineType: 'detectora',
    maintenanceType: 'correctivo',
    reason: 'Falla en sensor de detección UV',
    condition: 'inoperativa',
    date: '2026-02-04',
    technicianId: 'tech-001',
    technicianName: 'Carlos Mendoza',
    branch: 'Sucursal Lima Centro',
    status: 'en_proceso',
    counter: 567234,
    spareParts: [
      { id: 'sp-001', name: 'Sensor UV', partNumber: 'CUM-UV-2024', quantity: 1, unitPrice: 450 }
    ]
  },
  {
    id: 'wo-002',
    otNumber: 'OT-2026-0155',
    machineId: 'maq-002',
    machineSerialnumber: 'SN-2024-002',
    machineModel: 'Glory USF-51',
    machineType: 'clasificadora',
    maintenanceType: 'preventivo',
    reason: 'Mantenimiento programado mensual',
    condition: 'operativa_con_observaciones',
    date: '2026-02-03',
    technicianId: 'tech-001',
    technicianName: 'Carlos Mendoza',
    branch: 'Sucursal Lima Centro',
    status: 'completada',
    counter: 892456
  },
  {
    id: 'wo-003',
    otNumber: 'OT-2026-0154',
    machineId: 'maq-001',
    machineSerialnumber: 'SN-2024-001',
    machineModel: 'JetScan iFX i100',
    machineType: 'contadora',
    maintenanceType: 'preventivo',
    reason: 'Limpieza de sensores y calibración',
    condition: 'operativa',
    date: '2026-02-02',
    technicianId: 'tech-001',
    technicianName: 'Carlos Mendoza',
    branch: 'Sucursal Lima Centro',
    status: 'completada',
    counter: 1245890
  },
  {
    id: 'wo-004',
    otNumber: 'OT-2026-0153',
    machineId: 'maq-005',
    machineSerialnumber: 'SN-2024-005',
    machineModel: 'Kisan K-500F',
    machineType: 'contadora',
    maintenanceType: 'correctivo',
    reason: 'Atasco frecuente en alimentador',
    condition: 'operativa',
    date: '2026-02-01',
    technicianId: 'tech-001',
    technicianName: 'Carlos Mendoza',
    branch: 'Sucursal Lima Centro',
    status: 'completada',
    counter: 1876543,
    spareParts: [
      { id: 'sp-002', name: 'Rodillo alimentador', partNumber: 'KIS-RF-100', quantity: 2, unitPrice: 85 }
    ]
  },
  {
    id: 'wo-005',
    otNumber: 'OT-2026-0157',
    machineId: 'maq-004',
    machineSerialnumber: 'SN-2024-004',
    machineModel: 'De La Rue DLR 9000',
    machineType: 'empaquetadora',
    maintenanceType: 'preventivo',
    reason: 'Revisión trimestral programada',
    condition: 'operativa',
    date: '2026-02-05',
    technicianId: 'tech-001',
    technicianName: 'Carlos Mendoza',
    branch: 'Sucursal Lima Centro',
    status: 'pendiente',
    counter: 234567
  }
]

export const mockStats: DashboardStats = {
  totalMachines: 5,
  operative: 3,
  inoperative: 1,
  withObservations: 1,
  pendingOTs: 2,
  completedOTsThisMonth: 8,
  preventiveMaintenance: 5,
  correctiveMaintenance: 3
}

