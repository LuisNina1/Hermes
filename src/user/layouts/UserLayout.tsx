import { Outlet } from "react-router"
import { UserHeader } from "../components/UserHeader"
import { mockTechnician } from "@/lib/mock-data"
import { UserSidebar } from "../components/UserSidebar"

export const UserLayout = () => {
  return (
    <>
      <div className="flex h-screen bg-background">
        <UserSidebar
          isOpen={true}
          onClose={() => { }}
          activeSection="dashboard"
        ></UserSidebar>

        <div className="flex flex-1 flex-col overflow-hidden">
          <UserHeader technician={mockTechnician} onMenuToggle={() => { }}></UserHeader>
          <Outlet />
        </div>

      </div>
    </>
  )
}

