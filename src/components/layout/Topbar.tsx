'use client'

import MobileSidebar from './MobileSidebar'

export default function Topbar() {
  return (
    <header className="
      h-16
      flex
      items-center
      justify-between
      border-b
      bg-white
      px-4
      sm:px-6
      lg:px-8
    ">
      {/* Left */}
      <div className="flex items-center gap-3">
        <MobileSidebar />
        <div>
          <h1 className="font-semibold text-base">
            Bakery IMS
          </h1>
          <p className="
            hidden
            text-xs
            text-muted-foreground
            sm:block
          ">
            Inventory Management System
          </p>
        </div>
      </div>
      {/* Right */}
      <div className="text-right">
        <p className="text-sm font-medium">
          Welcome 👋
        </p>
        <p className="text-xs text-muted-foreground">
          Administrator
        </p>
      </div>
    </header>
  )
}