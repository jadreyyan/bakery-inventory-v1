import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-muted/20">
      {/* Desktop Sidebar */}
      <Sidebar />
      {/* Right Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <Topbar />
        {/* Page Content */}
        <main className="
          flex-1
          overflow-y-auto
          px-4
          py-5
          sm:px-6
          lg:px-8
        ">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}