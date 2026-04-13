import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Store, Users, ShoppingBag, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default async function SuperAdminDashboard() {
  const { userId, sessionClaims } = await auth()
  if (!userId) redirect('/sign-in')
  if (sessionClaims?.metadata?.role !== 'super_admin') redirect('/')

  const stats = [
    { label: 'Total Markets',  value: '0', icon: Store,       color: 'bg-blue-50 text-blue-600',   href: '/super-admin/markets' },
    { label: 'Total Sellers',  value: '0', icon: ShoppingBag, color: 'bg-green-50 text-green-600', href: '/super-admin/sellers' },
    { label: 'Total Users',    value: '0', icon: Users,       color: 'bg-purple-50 text-purple-600', href: '/super-admin/users' },
    { label: 'Platform Revenue', value: '0 RWF', icon: TrendingUp, color: 'bg-yellow-50 text-yellow-600', href: '#' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#16213e]">Platform Overview</h1>
        <p className="text-gray-500 mt-1">Everything happening across all markets.</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map(({ label, value, icon: Icon, color, href }) => (
          <Link href={href} key={label}>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-3xl font-bold text-[#16213e]">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="font-semibold text-[#16213e] mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/super-admin/markets/new">
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer border border-dashed border-gray-200">
                <div className="w-8 h-8 rounded-lg bg-[#16213e] flex items-center justify-center text-white text-sm font-bold">+</div>
                <div>
                  <p className="font-medium text-sm text-[#16213e]">Add New Market</p>
                  <p className="text-xs text-gray-400">Register a new market on the platform</p>
                </div>
              </div>
            </Link>
            <Link href="/super-admin/users">
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer border border-dashed border-gray-200">
                <div className="w-8 h-8 rounded-lg bg-[#16213e] flex items-center justify-center text-white text-sm font-bold">↑</div>
                <div>
                  <p className="font-medium text-sm text-[#16213e]">Assign Market Admin</p>
                  <p className="text-xs text-gray-400">Give a user admin role for a market</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="font-semibold text-[#16213e] mb-4">Registered Markets</h2>
          <div className="flex flex-col items-center justify-center py-8 text-center text-gray-400">
            <Store className="w-8 h-8 mb-2 opacity-30" />
            <p className="text-sm">No markets yet</p>
            <Link href="/super-admin/markets/new" className="text-xs text-[#16213e] font-medium mt-2 hover:underline">
              Add your first market →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
