'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { ShoppingBag, LayoutDashboard, Store, Users, ShoppingCart, Settings } from 'lucide-react'

const navItems = [
  { href: '/super-admin/dashboard', label: 'Overview',  icon: LayoutDashboard },
  { href: '/super-admin/markets',   label: 'Markets',   icon: Store },
  { href: '/super-admin/sellers',   label: 'Sellers',   icon: ShoppingBag },
  { href: '/super-admin/users',     label: 'Users',     icon: Users },
]

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#16213e] text-white flex flex-col fixed h-full z-40">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">Bantu Market</p>
              <p className="text-xs text-white/50">Super Admin</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-white text-[#16213e]'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/10 flex items-center gap-3">
          <UserButton afterSignOutUrl="/" />
          <div>
            <p className="text-sm font-medium">My Account</p>
            <p className="text-xs text-white/50">Super Admin</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 flex-1 bg-gray-50 min-h-screen">
        {children}
      </main>
    </div>
  )
}
