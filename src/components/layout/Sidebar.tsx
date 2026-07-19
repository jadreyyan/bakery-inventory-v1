'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

import {
  LayoutDashboard,
  Package,
  ArrowLeftRight,
  Boxes,
  FileBarChart2,
  History,
  LogOut,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Products',
    href: '/products',
    icon: Package,
  },
  {
    title: 'Stock Movements',
    href: '/movements',
    icon: ArrowLeftRight,
  },
  {
    title: 'Inventory',
    href: '/inventory',
    icon: Boxes,
  },
  // {
  //   title: 'Reports',
  //   href: '/reports',
  //   icon: FileBarChart2,
  // },
  {
    title: 'History',
    href: '/history',
    icon: History,
  },
]

export default function Sidebar() {

  const pathname = usePathname()
  const router = useRouter()


  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }


  return (
    <aside
      className="
        hidden
        lg:flex
        w-72
        flex-col
        border-r
        bg-white
      "
    >
      {/* Brand */}
      <div className="
        flex
        h-16
        items-center
        border-b
        px-6
      ">
        <div>
          <h1 className="text-lg font-bold">
            🥖 Bakery IMS
          </h1>
          <p className="text-xs text-muted-foreground">
            Inventory Management
          </p>
        </div>
      </div>
      {/* Menu */}
      <nav
        className="
          flex-1
          space-y-1
          overflow-y-auto
          p-4
        "
      >
        {navItems.map((item)=>{
          const Icon=item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                `
                flex
                items-center
                gap-3
                rounded-xl
                px-4
                py-3
                text-sm
                transition
                `,
                pathname===item.href
                ?
                'bg-primary text-primary-foreground'
                :
                'hover:bg-muted'
              )}
            >
              <Icon className="h-5 w-5"/>
              {item.title}
            </Link>
          )
        })}
      </nav>
      {/* Bottom */}
      <div className="
        border-t
        p-4
      ">
        <Button
          variant="outline"
          className="
            w-full
            justify-start
            rounded-xl
          "
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4"/>
          Sign Out
        </Button>
        <p className="
          mt-3
          text-center
          text-xs
          text-muted-foreground
        ">
          Bakery IMS v1.0
        </p>
      </div>
    </aside>
  )
}