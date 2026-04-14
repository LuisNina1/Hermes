import { mockStats, mockTechnician, mockWorkOrders } from "@/lib/mock-data"
import { StatsCards } from "../components/UserStatsCard"
import { UserQuickActions } from "../components/UserQuickActions"
import { UserWorkOrdersList } from "../components/UserWorkOrderList"
import { UserActivitySummary } from "../components/UserActivitySummary"

export const UserDashboard = () => {
  return (
    <>
      <main className="flex-1 overflow-y-auto p-4 lg:p-6">
        {/* Welcome Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            Bienvenido, {mockTechnician.name.split(' ')[0]}
          </h2>
          <p className="text-muted-foreground mt-1">
            {mockTechnician.branch} • {new Date().toLocaleDateString('es-PE', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* Stats Cards */}
        <section className="mb-6">
          <StatsCards stats={mockStats} />
        </section>

        {/* Quick Actions */}
        <section className="mb-6">
          <UserQuickActions />
        </section>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Work Orders - Takes 2 columns */}
          <div className="lg:col-span-2">
            <UserWorkOrdersList workOrders={mockWorkOrders} />
          </div>

          {/* Activity Summary */}
          <div>
            <UserActivitySummary />
          </div>
        </div>

        {/* Machines List */}
        {/* {<section className="mt-6">
            <MachinesList machines={mockMachines} />
          </section>} */}
      </main>
    </>
  )
}

