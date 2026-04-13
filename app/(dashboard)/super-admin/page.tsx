import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function SuperAdminDashboard() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-[#16213e] mb-2">Super Admin Dashboard</h1>
      <p className="text-gray-500">Manage all markets and platform settings.</p>
      <div className="mt-10 grid sm:grid-cols-3 gap-6">
        {[
          { label: 'Total Markets', value: '0' },
          { label: 'Total Sellers', value: '0' },
          { label: 'Platform Revenue', value: '0 RWF' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-3xl font-bold text-[#16213e] mt-1">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
